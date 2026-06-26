import TechClient from '@/components/TechClient';
import { techSections } from '@/lib/about';

export default function Page() {
  return <TechClient sections={techSections} />;
}
