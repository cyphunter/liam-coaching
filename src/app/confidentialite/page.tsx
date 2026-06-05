import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { PageHero } from "@/components/public/page-hero";

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité : données collectées, finalités, durée de conservation et vos droits (RGPD).",
  path: "/confidentialite",
  noindex: true,
});

export default function ConfidentialitePage() {
  const { contact, legal } = siteConfig;
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Vos données"
          title="Politique de confidentialité"
          intro="Le respect de votre vie privée est essentiel. Voici comment vos données sont traitées."
        />
        <section className="bg-paper pb-24 pt-4 lg:pb-32">
          <div className="container-narrow space-y-10 text-stone-600">
            <p className="text-sm text-stone-400">Dernière mise à jour : juin 2026.</p>

            <div>
              <h2 className="font-display text-2xl text-ink">Responsable du traitement</h2>
              <p className="mt-3 leading-relaxed">
                {legal.publisher}, {siteConfig.role} ({contact.city}). Contact :{" "}
                <a
                  href={`mailto:${legal.dpoEmail}`}
                  className="font-medium text-gold-700 underline-offset-4 hover:underline"
                >
                  {legal.dpoEmail}
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Données collectées</h2>
              <p className="mt-3 leading-relaxed">
                Via le formulaire de candidature, nous collectons uniquement les informations que
                vous nous transmettez : nom et prénom, email, téléphone (facultatif), type
                d&apos;activité, taux de closing actuel, lien (facultatif) et le contenu de votre
                message. Aucune donnée n&apos;est collectée à votre insu.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Finalités &amp; base légale</h2>
              <p className="mt-3 leading-relaxed">
                Ces données servent exclusivement à répondre à votre demande et à établir, le
                cas échéant, une proposition de prestation. La base légale est votre
                consentement et l&apos;exécution de mesures précontractuelles prises à votre
                demande.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Destinataires</h2>
              <p className="mt-3 leading-relaxed">
                Vos données sont destinées au seul {legal.publisher}. L&apos;acheminement des
                emails est assuré par notre sous-traitant Resend (service d&apos;envoi
                transactionnel), qui agit pour notre compte et ne réutilise pas vos données.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Durée de conservation</h2>
              <p className="mt-3 leading-relaxed">
                Vos données sont conservées pendant la durée nécessaire au traitement de votre
                demande, puis archivées jusqu&apos;à 3 ans après notre dernier contact à des
                fins de suivi commercial, avant suppression.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Vos droits</h2>
              <p className="mt-3 leading-relaxed">
                Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de
                rectification, d&apos;effacement, d&apos;opposition, de limitation et de
                portabilité de vos données. Pour les exercer, écrivez à{" "}
                <a
                  href={`mailto:${legal.dpoEmail}`}
                  className="font-medium text-gold-700 underline-offset-4 hover:underline"
                >
                  {legal.dpoEmail}
                </a>
                . Vous pouvez également introduire une réclamation auprès de la CNIL
                (www.cnil.fr).
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Cookies</h2>
              <p className="mt-3 leading-relaxed">
                Ce site n&apos;utilise aucun cookie de suivi ni de publicité. Aucun bandeau
                cookies n&apos;est donc nécessaire. Si une mesure d&apos;audience était ajoutée,
                elle le serait via une solution respectueuse de la vie privée et sans cookie.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">Sécurité &amp; hébergement</h2>
              <p className="mt-3 leading-relaxed">
                Le site est hébergé par {legal.host.name} et servi exclusivement en HTTPS. Des
                en-têtes de sécurité (CSP, HSTS, etc.) sont en place pour protéger la
                transmission de vos données.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
