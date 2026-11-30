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
      title: "Case Study Progetto Web | southdv.studio",
      description: "Visualizza il case study e i dettagli tecnici del sito web sviluppato da southdv.studio.",
    };
  }

  const title = `${project.client} — Case Study ${project.category} | southdv.studio`;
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
    twitter: {
      card: "summary_large_image",
      title,
      description: description.slice(0, 155),
      images: [project.image],
    },
  };
}

export default async function ProjectDetailLayout({ params, children }: Props) {
  const { id } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.id === id);

  const imageUrl = project
    ? project.image.startsWith("http")
      ? project.image
      : `https://southdvstudio.eu${project.image}`
    : null;

  const jsonLdProject = project
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://southdvstudio.eu",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Portfolio",
                item: "https://southdvstudio.eu/portfolio",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: project.client,
                item: `https://southdvstudio.eu/portfolio/${id}`,
              },
            ],
          },
          {
            "@type": "CreativeWork",
            name: `Sito Web ${project.client}`,
            headline: `Sito web per ${project.client} - ${project.category}`,
            image: imageUrl,
            description: project.description,
            creator: {
              "@id": "https://southdvstudio.eu/#organization",
            },
            genre: project.category,
            keywords: project.tags?.join(", "),
          },
        ],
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
