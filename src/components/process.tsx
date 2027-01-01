import { Container } from "@/components/ui/container";
import { processSteps } from "@/lib/data";

export function Process() {
  return (
    <section id="jak-pracujemy" className="py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="title">Od pomysłu do startu w czterech krokach</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Nie musisz mieć gotowego projektu. Przez cały czas wiesz, na jakim etapie jesteśmy.
          </p>
          <a href="#kontakt" className="btn-primary mt-8">
            Zacznij od kroku pierwszego
          </a>
        </div>

        <ol>
          {processSteps.map((step) => (
            <li
              key={step.number}
              className="grid grid-cols-[3.5rem_1fr] gap-4 border-t-4 border-foreground py-10 sm:grid-cols-[7rem_1fr]"
            >
              <span aria-hidden className="text-6xl leading-none font-extrabold text-accent-text sm:text-8xl">
                {Number(step.number)}
              </span>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{step.title}</h3>
                <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
