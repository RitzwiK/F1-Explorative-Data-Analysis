import AnalysisClient from '@/components/AnalysisClient';
import { pitByYear, lapByYear, dhlWinners } from '@/lib/data';

export default function Page() {
  return <AnalysisClient pit={pitByYear} lap={lapByYear} dhl={dhlWinners} />;
}
