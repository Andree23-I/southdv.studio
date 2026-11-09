import type { Metadata } from "next";
import { getProjects } from "@/lib/projects";

interface Props {
  params: Promise<{ id: string }>;
  children: React.ReactNode;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Progetto Web | southdv.studio",
      description: "Visualizza il case study e i dettagli tecnici del sito web sviluppato da southdv.studio.",
    };
  }

  const title = `${project.client} | Case Study Sito Web`;
  const description = `Scopri come abbiamo sviluppato il sito web per ${project.client} (${project.category}): architettura Next.js, design su misura e caricamento ultra-rapido.`;

  return {
    title,
    description: description.slice(0, 155),
    alternates: {
      canonical: `/portfolio/${id}`,
    },
    openGraph: {
      title,
      description: description.slice(0, 155),
      url: `https://southdvstudio.eu/portfolio/${id}`,
      images: [
        {
          url: project.image,
          alt: `Showcase del sito web ${project.client}`,
        },
      ],
    },
  };
}

export default async function ProjectDetailLayout({ params, children }: Props) {
  const { id } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.id === id);

  const jsonLdProject = project
    ? {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: `Sito Web ${project.client}`,
        headline: `Sito web per ${project.client} - ${project.category}`,
        image: `https://southdvstudio.eu${project.image}`,
        description: project.description,
        creator: {
          "@type": "Organization",
          name: "southdv.studio",
          url: "https://southdvstudio.eu",
        },
        genre: project.category,
        keywords: project.tags?.join(", "),
      }
    : null;

  return (
    <>
      {jsonLdProject && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdProject) }}
        />
      )}
      {children}
    </>
  );
}
