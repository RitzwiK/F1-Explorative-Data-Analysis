import TracksClient from '@/components/TracksClient';
import { circuits } from '@/lib/content';

export default function Page() {
  return <TracksClient circuits={circuits} />;
}
