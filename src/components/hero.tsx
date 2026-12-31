import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SketchToApp } from "@/components/sketch-to-app";

export function Hero() {
  return (
    <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <h1
            className="text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-foreground sm:text-6xl"
          >
            Przynieś pomysł.
            <br />
            Resztę zrobimy razem.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Tworzymy aplikacje internetowe i współpracujemy z każdym, kto ma pomysł. Pomożemy
            wybrać kolory, projekt i styl, a potem zamienimy to w prawdziwą rzecz.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#kontakt" className="btn-primary group">
              Opowiedz o pomyśle
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#aplikacje" className="link text-sm font-medium text-foreground">
              Zobacz, nad czym pracujemy
            </a>
          </div>
        </div>

        <div>
          <SketchToApp />
        </div>
      </Container>
    </section>
  );
}
