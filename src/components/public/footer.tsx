import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Linkedin, Instagram } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const year = new Date().getFullYear();

export function Footer() {
  const { contact, social } = siteConfig;

  return (
    <footer className="section-noir grain relative overflow-hidden">
      <div aria-hidden className="aurora opacity-40" />
      <div className="container-soft relative">
        {/* Bloc haut : signature + CTA */}
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="eyebrow eyebrow--light">{siteConfig.name}</p>
            <p className="fluid-h3 mt-5 max-w-md font-display text-ivory">
              Tes prospects se closent{" "}
              <span className="italic-display gradient-gold">eux-mêmes</span>.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric via-gold-500 to-violet px-6 py-3 text-sm font-semibold text-white shadow-gold-glow transition hover:brightness-110"
            >
              Candidater
              <ArrowUpRight
                size={16}
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-6 lg:grid-cols-3">
            {/* Navigation */}
            <nav aria-label="Pied de page — navigation">
              <p className="text-xs uppercase tracking-[0.2em] text-gold-300/80">Explorer</p>
              <ul className="mt-4 space-y-3 text-sm text-cream-100/80">
                <li>
                  <Link href="/" className="transition-colors hover:text-gold-300">
                    Accueil
                  </Link>
                </li>
                {siteConfig.navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-colors hover:text-gold-300">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/contact" className="transition-colors hover:text-gold-300">
                    Candidater
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Contact */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold-300/80">Contact</p>
              <ul className="mt-4 space-y-3 text-sm text-cream-100/80">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-gold-300"
                  >
                    <Mail size={14} aria-hidden className="text-gold-400" />
                    {contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin size={14} aria-hidden className="mt-1 text-gold-400" />
                  <span>{contact.serviceAreaLabel}</span>
                </li>
              </ul>
            </div>

            {/* Réseaux */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold-300/80">Réseaux</p>
              <ul className="mt-4 space-y-3 text-sm text-cream-100/80">
                {social.linkedin ? (
                  <li>
                    <a
                      href={social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-gold-300"
                    >
                      <Linkedin size={14} aria-hidden className="text-gold-400" />
                      LinkedIn
                    </a>
                  </li>
                ) : null}
                {social.instagram ? (
                  <li>
                    <a
                      href={social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-gold-300"
                    >
                      <Instagram size={14} aria-hidden className="text-gold-400" />
                      Instagram
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>

        {/* Bas : légal */}
        <div className="flex flex-col gap-4 py-8 text-xs text-cream-100/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName} — {siteConfig.role}.
            <span className="mt-1 block text-cream-100/40">
              Réalisation par{" "}
              <a
                href="https://solid-solution.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors hover:text-gold-300"
              >
                Solid Solution
              </a>
            </span>
          </p>
          <nav aria-label="Liens légaux" className="flex flex-wrap gap-x-6 gap-y-2">
            {siteConfig.footerNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-gold-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
