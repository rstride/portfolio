import * as motion from 'motion/react-client';
import { buildPageMetadata, pageSeo } from '@/lib/seo';

export const metadata = buildPageMetadata({
  locale: 'fr',
  ...pageSeo.privacy.fr,
  noIndex: true,
});

export default function PrivacyPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="reading-frame frame-stack py-24 min-h-[80vh]"
    >
      <div className="reading-column">
        <span className="font-mono text-primary uppercase tracking-[0.3em] text-xs mb-6 block">
          Informations légales
        </span>
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-on-surface tracking-tighter leading-none mb-12">
          POLITIQUE DE <br />
          <span className="text-primary">CONFIDENTIALITÉ.</span>
        </h1>
        
        <div className="space-y-8 text-on-surface-variant leading-relaxed font-light">
        <section>
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">1. Collecte des données</h2>
          <p>Le formulaire transmet par e-mail votre nom, votre adresse e-mail, le type de demande, votre message et, si vous les indiquez, votre organisation et votre téléphone. Un libellé peut identifier le lien utilisé pour ouvrir le formulaire. Le serveur utilise temporairement votre adresse IP en mémoire pour limiter les envois abusifs.</p>
        </section>

        <section>
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">2. Utilisation des données</h2>
          <p>
            Les informations transmises via le formulaire de contact sont utilisées exclusivement dans le but de répondre à votre demande. Elles ne sont en aucun cas vendues, cédées ou partagées à des tiers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">3. Cookies et traceurs</h2>
          <p>
            Ce site n&apos;utilise pas de cookies de suivi publicitaire ou d&apos;analyse comportementale intrusifs. Seuls des cookies techniques strictement nécessaires au bon fonctionnement du site peuvent être déposés.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">4. Sécurité des échanges</h2>
          <p>
            Les informations envoyées via le formulaire sont utilisées pour répondre à la demande et transmises par e-mail au destinataire configuré. Évitez d&apos;y inclure des secrets, identifiants, jetons d&apos;accès ou données sensibles.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">5. Vos droits</h2>
          <p>
            Conformément à la réglementation en vigueur (RGPD), vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression et d&apos;opposition concernant vos données personnelles. Pour exercer ces droits, veuillez me contacter via le formulaire dédié.
          </p>
        </section>
        </div>
      </div>
    </motion.div>
  );
}
