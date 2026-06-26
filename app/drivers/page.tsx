import DriversClient from '@/components/DriversClient';
import { driverCards } from '@/lib/content';

export default function Page() {
  return <DriversClient drivers={driverCards} />;
}
