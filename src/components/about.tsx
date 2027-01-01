import { Container } from "@/components/ui/container";
import { contactInfo } from "@/lib/data";

export function About() {
  return (
    <section id="o-nas" className="py-24 sm:py-32">
      <Container>
        <h2 className="text-5xl leading-none font-extrabold tracking-tight sm:text-8xl">
          Paweł Śleziński
        </h2>
        <div className="mt-10 grid gap-8 border-t-4 border-foreground pt-8 lg:grid-cols-2 lg:gap-20">
          <p className="text-2xl leading-snug sm:text-3xl">
            Rozmawiasz bezpośrednio z osobą, która buduje Twoją aplikację. Bez pośredników.
          </p>
          <div>
            <p className="text-lg leading-relaxed text-muted">
              Współpracujemy z każdym, kto ma pomysł: z osobą prywatną, szkołą czy firmą.
            </p>
            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
              className="link mt-6 inline-block text-2xl font-extrabold sm:text-3xl"
            >
              {contactInfo.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
