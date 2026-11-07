import { NextResponse } from "next/server";
import { getProjects, saveProjects, ProjectItem } from "@/lib/projects";
import { isUserAdmin } from "@/lib/adminAuth";

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  const isAdmin = await isUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Accesso non autorizzato" }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (!Array.isArray(body)) {
      return NextResponse.json({ error: "Dati non validi: array atteso" }, { status: 400 });
    }

    const ok = await saveProjects(body as ProjectItem[]);
    if (!ok) {
      return NextResponse.json({ error: "Errore durante il salvataggio" }, { status: 500 });
    }

    return NextResponse.json({ success: true, count: body.length });
  } catch (error) {
    return NextResponse.json({ error: "Errore interno" }, { status: 500 });
  }
}
