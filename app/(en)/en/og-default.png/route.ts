import { socialCard } from '@/features/home/social-card';

export const dynamic = 'force-static';

export function GET() {
  return socialCard('en');
}
