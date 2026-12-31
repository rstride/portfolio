import { searchIndex } from '@/features/blog/archive-data';

export const dynamic = 'force-static';

export function GET() {
  return searchIndex('en');
}
