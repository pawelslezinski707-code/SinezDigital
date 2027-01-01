import Image from "next/image";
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
            Tworzymy aplikacje internetowe. Pomagamy dopracować pomysł, wybrać kolory i styl,
            a potem zbudować całość.
          </p>
          <a href="#kontakt" className="btn-primary mt-10 sm:text-xl">
            Opowiedz o pomyśle
          </a>
        </div>

        <div className="relative mx-auto aspect-[1/2] w-64 overflow-hidden rounded-[2.75rem] border-8 border-foreground bg-card sm:w-80 motion-safe:animate-[rise_700ms_cubic-bezier(0.22,1,0.36,1)]">
          <Image
            src="/portfolio/hablamos-telefon.jpg"
            alt="Aplikacja Hablamos na telefonie"
            fill
            priority
            sizes="20rem"
            className="object-cover object-top"
          />
        </div>
      </Container>
    </section>
  );
}
