import { ContactPage } from '@/features/contact/contact-page';
import { buildPageMetadata, pageSeo } from '@/lib/seo';

export const metadata = buildPageMetadata({ locale: 'en', ...pageSeo.contact.en });

export default function Page() {
  return <ContactPage locale="en" />;
}
