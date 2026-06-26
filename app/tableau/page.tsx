import TableauClient from '@/components/TableauClient';
import { tableauDashboards } from '@/lib/about';

export default function Page() {
  return <TableauClient dashboards={tableauDashboards} />;
}
