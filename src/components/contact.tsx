"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { contactInfo, socialLinks } from "@/lib/data";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState("");
  const successRef = useRef<HTMLHeadingElement>(null);

  // Formularz znika po wysłaniu, więc fokus przechodzi na potwierdzenie.
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    const endpoint = formspreeId
      ? formspreeId.startsWith("http")
        ? formspreeId
        : `https://formspree.io/f/${formspreeId}`
      : "/api/contact";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Request failed");

      setSentTo(String(data.email));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="kontakt" className="bg-accent py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="text-ink lg:col-span-5">
          <h2 className="title">Opowiedz nam o swoim pomyśle</h2>
          <p className="mt-6 text-xl leading-snug">
            Wypełnij formularz lub zadzwoń. Odpowiadamy w ciągu 24 godzin.
          </p>
          <a
            href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
            className="mt-8 inline-flex items-center gap-3 text-2xl font-extrabold underline-offset-4 hover:underline focus-visible:outline-ink sm:text-3xl"
          >
            <Phone aria-hidden className="h-7 w-7" />
            {contactInfo.phone}
          </a>
          <div className="mt-8 flex gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-accent focus-visible:outline-ink"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>

        {status === "success" ? (
          <div className="flex flex-col items-start justify-center rounded-2xl border border-surface-border bg-card p-6 sm:p-8 lg:col-span-7">
            <CheckCircle2 aria-hidden className="h-8 w-8 text-emerald-700" />
            <h3
              ref={successRef}
              tabIndex={-1}
              className="mt-4 text-2xl font-semibold tracking-tight text-foreground outline-none"
            >
              Dziękujemy, wiadomość wysłana
            </h3>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-muted">
              Odpiszemy na adres{" "}
              <span className="font-medium break-all text-foreground">{sentTo}</span>.
              Jeśli wolisz porozmawiać, zadzwoń.
            </p>
            <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-8">
              Napisz kolejną wiadomość
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-2xl border border-surface-border bg-card p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Imię i nazwisko
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  className="field"
                  placeholder="Jan Kowalski"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Adres e-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  className="field"
                  placeholder="jan@przyklad.pl"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Wiadomość
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                maxLength={5000}
                className="field resize-none"
                placeholder="Opisz swój pomysł, nawet w kilku zdaniach"
              />
            </div>

            <p className="text-xs leading-relaxed text-muted">
              Wysyłając formularz, przekazujesz nam swoje dane, abyśmy mogli
              odpowiedzieć na wiadomość. Szczegóły znajdziesz w{" "}
              <Link
                href="/polityka-prywatnosci"
                className="link text-foreground"
              >
                polityce prywatności
              </Link>
              .
            </p>

            <button
              type="submit"
              disabled={status === "loading"}
              className="btn-primary self-start disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {status === "loading" ? "Wysyłanie..." : "Wyślij wiadomość"}
            </button>

            <div role="status" aria-live="polite">
              {status === "error" && (
                <p className="flex items-center gap-2 text-sm font-medium text-red-700">
                  <AlertCircle className="h-4 w-4" />
                  Coś poszło nie tak. Spróbuj ponownie lub zadzwoń bezpośrednio.
                </p>
              )}
            </div>
          </form>
        )}
      </Container>
    </section>
  );
}
