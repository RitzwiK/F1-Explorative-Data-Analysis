import ReferencesClient from '@/components/ReferencesClient';
import { referenceData } from '@/lib/about';

export default function Page() {
  return <ReferencesClient data={referenceData} />;
}
