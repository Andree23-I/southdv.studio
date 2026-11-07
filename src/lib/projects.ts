import fs from "fs";
import path from "path";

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

export function getProjects(): ProjectItem[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const fileData = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(fileData);
    }
  } catch (error) {
    console.error("Error reading projects.json:", error);
  }
  return [];
}

export function saveProjects(projects: ProjectItem[]): boolean {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(projects, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error writing projects.json:", error);
    return false;
  }
}
