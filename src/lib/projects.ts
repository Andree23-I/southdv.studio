import fs from "fs";
import path from "path";
import { getSupabaseClient } from "./supabase";

export interface ProjectItem {
  id: string;
  client: string;
  category: "Local Business" | "E-Commerce" | "Ristorazione" | "Professionisti";
  categoryBadge?: string;
  image: string;
  plan: string;
  description: string;
  tags: string[];
  featuredInHome?: boolean;
  link?: string;
}

const DATA_FILE = path.join(process.cwd(), "src", "data", "projects.json");

function getLocalProjects(): ProjectItem[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const fileData = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(fileData);
    }
  } catch (error) {
    console.error("Error reading local projects.json:", error);
  }
  return [];
}

export async function getProjects(): Promise<ProjectItem[]> {
  const supabase = getSupabaseClient();
  const localList = getLocalProjects();
  const localLinksMap: Record<string, string> = {};
  for (const lp of localList) {
    if (lp.link) {
      localLinksMap[lp.id] = lp.link;
    }
  }

  if (supabase) {
    try {
      // Fetch optional link mapping from admin_settings
      let cloudLinksMap: Record<string, string> = {};
      try {
        const { data: settingsData } = await supabase
          .from("admin_settings")
          .select("value")
          .eq("key", "project_links")
          .maybeSingle();

        if (settingsData?.value && typeof settingsData.value === "object") {
          cloudLinksMap = settingsData.value;
        }
      } catch (err) {
        // Ignore settings fetch error
      }

      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("order_index", { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((item: any) => {
          const clientName = item.client || item.title || "";
          const link =
            item.link ||
            cloudLinksMap[item.id] ||
            localLinksMap[item.id] ||
            (clientName.includes(".") && !clientName.includes(" ")
              ? `https://${clientName}`
              : `/portfolio/${item.id}`);

          return {
            id: item.id,
            client: clientName,
            category: item.category,
            categoryBadge: item.category_badge || item.categoryBadge || "bg-[#1c9cf0] text-white",
            image: item.image,
            plan: item.plan,
            description: item.description,
            tags: Array.isArray(item.tags)
              ? item.tags
              : typeof item.tags === "string"
              ? item.tags.startsWith("[")
                ? JSON.parse(item.tags)
                : item.tags.split(",").map((t: string) => t.trim())
              : [],
            featuredInHome:
              item.featured_in_home !== undefined
                ? item.featured_in_home
                : item.featuredInHome !== undefined
                ? item.featuredInHome
                : true,
            link,
          };
        });
      }
    } catch (e) {
      console.warn("Supabase fetch failed, falling back to local storage:", e);
    }
  }

  return localList.map((p) => ({
    ...p,
    link:
      p.link ||
      (p.client?.includes(".") && !p.client.includes(" ")
        ? `https://${p.client}`
        : `/portfolio/${p.id}`),
  }));
}

export async function getProjectById(id: string): Promise<ProjectItem | null> {
  const all = await getProjects();
  return all.find((p) => p.id === id) || null;
}

export async function saveProjects(projects: ProjectItem[]): Promise<boolean> {
  let supabaseSuccess = false;
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      // 1. Save links map to admin_settings so it works without requiring schema change
      const linksMap: Record<string, string> = {};
      projects.forEach((p) => {
        if (p.link) linksMap[p.id] = p.link;
      });

      try {
        await supabase.from("admin_settings").upsert(
          {
            key: "project_links",
            value: linksMap,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "key" }
        );
      } catch (err) {
        console.warn("Failed saving project_links to admin_settings:", err);
      }

      // 2. Prepare rows for projects table
      const rowsWithLink = projects.map((p, idx) => ({
        id: p.id,
        client: p.client,
        category: p.category,
        category_badge: p.categoryBadge || "bg-[#1c9cf0] text-white",
        image: p.image,
        plan: p.plan,
        description: p.description,
        tags: p.tags,
        featured_in_home: p.featuredInHome !== false,
        link: p.link || null,
        order_index: idx,
        updated_at: new Date().toISOString(),
      }));

      // Try with link first (if table column exists)
      let { error: upsertError } = await supabase
        .from("projects")
        .upsert(rowsWithLink, { onConflict: "id" });

      if (upsertError && upsertError.message?.includes("link")) {
        // If column 'link' is missing in projects schema, upsert without link
        const rowsWithoutLink = rowsWithLink.map(({ link, ...rest }) => rest);
        const retryRes = await supabase
          .from("projects")
          .upsert(rowsWithoutLink, { onConflict: "id" });
        upsertError = retryRes.error;
      }

      if (!upsertError) {
        supabaseSuccess = true;
        // Clean up deleted projects
        const ids = projects.map((p) => p.id);
        if (ids.length > 0) {
          await supabase.from("projects").delete().not("id", "in", `("${ids.join('","')}")`);
        }
      } else {
        console.error("Supabase upsert error:", upsertError);
      }
    } catch (e) {
      console.error("Failed saving to Supabase:", e);
    }
  }

  // Also write to local file when on writable filesystem (e.g. local dev)
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(projects, null, 2), "utf-8");
    return true;
  } catch (error) {
    // If on read-only server (like Vercel), return whether Supabase succeeded
    return supabaseSuccess;
  }
}
