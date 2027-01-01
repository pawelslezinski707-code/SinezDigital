import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { projects } from "@/lib/data";

const demos = projects.filter((project) => project.demoUrl);

export function Websites() {
  return (
    <section id="strony" className="bg-surface py-24 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            Potrzebujesz strony internetowej?
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
            Taką też możemy zrobić. Obok są projekty demonstracyjne, nie strony prawdziwych
            klientów.
          </p>
        </div>
        <ul className="border-b-2 border-foreground">
          {demos.map((demo) => (
            <li key={demo.id} className="border-t-2 border-foreground">
              <Link
                href={`/portfolio/${demo.id}`}
                className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-accent-text"
              >
                <span>
                  <span className="block text-xl font-extrabold sm:text-2xl">{demo.name}</span>
                  <span className="text-sm text-muted">{demo.categoryLabel}</span>
                </span>
                <ArrowUpRight className="h-6 w-6 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
