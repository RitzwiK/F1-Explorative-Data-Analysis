import HistoricalClient from '@/components/HistoricalClient';
import { youngestWinners, oldestWinners, mostNoWin, unluckyDrivers } from '@/lib/data';

export default function Page() {
  return <HistoricalClient youngest={youngestWinners} oldest={oldestWinners} noWin={mostNoWin} unlucky={unluckyDrivers} />;
}
