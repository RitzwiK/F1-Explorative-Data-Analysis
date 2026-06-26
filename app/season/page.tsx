import SeasonClient from '@/components/SeasonClient';
import { driverLabels, consLabels, rbrDrivers, rbrCons, h2hHamVer, teamH2H } from '@/lib/year';

export default function Page() {
  return <SeasonClient driverLabels={driverLabels} consLabels={consLabels}
    rbrDrivers={rbrDrivers} rbrCons={rbrCons} h2h={h2hHamVer} teamH2H={teamH2H} />;
}
