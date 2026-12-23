import { ContactPage } from '@/features/contact/contact-page';
import { buildPageMetadata, pageSeo } from '@/lib/seo';

export const metadata = buildPageMetadata({ locale: 'fr', ...pageSeo.contact.fr });

export default function Page() {
  return <ContactPage locale="fr" />;
}
