import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { DemoFrame } from "@/components/demo-frame";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects
    .filter((project) => project.demoUrl)
    .map((project) => ({ slug: project.id }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

function getProject(slug: string) {
  return projects.find((project) => project.id === slug && project.demoUrl);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Realizacja nie znaleziona" };
  }

  return {
    title: project.name,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || !project.demoUrl) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="flex-1 pt-32 pb-24 sm:pt-40 sm:pb-32">
        <Container>
          <Link
            href="/#strony"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Wróć na stronę główną
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-surface-border bg-card px-4 py-1 text-sm text-muted">
              {project.categoryLabel}
            </span>
            {project.demo && (
              <span className="text-lg font-extrabold text-accent-text">
                Projekt demonstracyjny
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {project.name}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {project.description}
          </p>

          <DemoFrame src={project.demoUrl} title={project.name} />

          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="text-xl font-semibold text-foreground">
                Co warto zobaczyć w tym projekcie
              </h2>
              <ul className="mt-6 space-y-4">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" />
                    <span className="text-base leading-relaxed text-foreground/90">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-surface-border bg-card p-6">
              <h3 className="text-base font-semibold text-foreground">
                Podoba Ci się ten styl?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Możemy zrobić podobną stronę dla Ciebie. Pomożemy też wybrać
                kolory i styl.
              </p>
              <Link
                href="/#kontakt"
                className="btn-primary mt-5"
              >
                Zapytaj o podobną stronę
              </Link>
            </div>
          </div>

          <Link
            href="/#strony"
            className="mt-16 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Wróć na stronę główną
          </Link>
        </Container>
      </main>
      <Footer />
    </>
  );
}
