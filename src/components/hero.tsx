import { Phone } from "@/components/phone";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section className="overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div>
          <h1 className="text-[2.75rem] leading-[1.02] font-extrabold tracking-tight text-balance sm:text-7xl xl:text-[5.5rem]">
            Z Twojego pomysłu składamy aplikację.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed sm:text-2xl sm:leading-snug">
            Tworzymy aplikacje na telefon i komputer, także internetowe. Pomagamy dopracować pomysł, wybrać kolory i styl,
            a potem zbudować całość.
          </p>
          <a href="#kontakt" className="btn-primary mt-10 sm:text-xl">
            Opowiedz o pomyśle
          </a>
        </div>

        <Phone />
      </Container>
    </section>
  );
}
