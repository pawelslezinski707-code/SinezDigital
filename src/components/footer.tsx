import Link from "next/link";
import { navLinks, socialLinks, contactInfo } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-surface-border bg-background">
      <Container className="py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-base font-semibold text-foreground"
            >
              <Logo className="h-8 w-8" />
              Sinez Digital
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Tworzymy aplikacje i pomagamy zamieniać pomysły w prawdziwe
              rzeczy. Robimy też strony internetowe.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Nawigacja</h3>
            <ul className="mt-2 flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${link.href}`}
                    className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-foreground sm:min-h-8"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Kontakt</h3>
            <ul className="mt-2 flex flex-col">
              <li>
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                  className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-foreground sm:min-h-8"
                >
                  {contactInfo.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Social media</h3>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-surface-border text-muted transition-colors hover:border-foreground hover:text-foreground"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-surface-border pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            © {year} Sinez Digital. Wszelkie prawa zastrzeżone.
          </p>
          <Link
            href="/polityka-prywatnosci"
            className="inline-flex min-h-11 items-center text-xs text-muted transition-colors hover:text-foreground sm:min-h-8"
          >
            Polityka prywatności
          </Link>
        </div>
      </Container>
    </footer>
  );
}
