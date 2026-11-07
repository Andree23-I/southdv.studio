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

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("order_index", { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((item: any) => ({
          id: item.id,
          client: item.client || item.title || "",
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
        }));
      }
    } catch (e) {
      console.warn("Supabase fetch failed, falling back to local storage:", e);
    }
  }

  return getLocalProjects();
}

export async function saveProjects(projects: ProjectItem[]): Promise<boolean> {
  let supabaseSuccess = false;
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      const rows = projects.map((p, idx) => ({
        id: p.id,
        client: p.client,
        category: p.category,
        category_badge: p.categoryBadge || "bg-[#1c9cf0] text-white",
        image: p.image,
        plan: p.plan,
        description: p.description,
        tags: p.tags,
        featured_in_home: p.featuredInHome !== false,
        order_index: idx,
        updated_at: new Date().toISOString(),
      }));

      const { error: upsertError } = await supabase
        .from("projects")
        .upsert(rows, { onConflict: "id" });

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
