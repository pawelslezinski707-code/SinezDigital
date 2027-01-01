import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { projects } from "@/lib/data";

const apps = projects.filter((project) => project.category === "aplikacje");

export function Apps() {
  return (
    <section id="aplikacje" className="bg-surface pt-24 sm:pt-32">
      <Container>
        {apps.map((app) => (
          <article key={app.id}>
            <h2 className="title max-w-4xl">
              {app.name}: aplikacja, którą teraz budujemy
            </h2>

            <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-20">
              <div>
                <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">{app.description}</p>
                <a
                  href={app.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-8"
                >
                  Otwórz aplikację
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </div>
              <ul>
                {app.highlights.map((highlight) => (
                  <li key={highlight} className="border-t border-foreground/20 py-3 text-base leading-relaxed">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-16 grid gap-8 border-t-4 border-accent py-10 sm:grid-cols-2 sm:gap-20">
              <p className="text-xl leading-snug">
                <strong className="font-extrabold">Asystent AI w Twojej aplikacji.</strong> Możemy
                dodać pomocnika dla użytkowników, podobnie jak zakładka AI w Hablamos.
              </p>
              <p className="text-xl leading-snug">
                <strong className="font-extrabold">Uczysz albo prowadzisz kurs?</strong> Aplikację do
                nauki możemy zbudować też dla Twojej szkoły.
              </p>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl bg-card">
              <Image
                src={app.image}
                alt={`Ekran aplikacji ${app.name}`}
                fill
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="object-cover object-top"
              />
            </div>
          </article>
        ))}
      </Container>
    </section>
  );
}
