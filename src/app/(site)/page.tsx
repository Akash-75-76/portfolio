import { getSite } from '@/lib/content';
import { HomePage } from '@/components/HomePage';

export const dynamic = 'force-static';
export default async function Page() {
  return <HomePage site={await getSite()} />;
}
