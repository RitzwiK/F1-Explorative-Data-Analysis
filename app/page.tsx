import { modelMetrics } from '@/lib/data';
import { driverStandings2026, constructorStandings2026, SEASON_2026_ROUND, SEASON_2026_NEXT, upcomingRaces2026 } from '@/lib/standings2026';
import { lapDistribution, paceProgression, fastestLap, medianLap, corpusStats } from '@/lib/homecharts';
import HomeClient from '@/components/HomeClient';

export default function Home() {
  return (
    <HomeClient
      metrics={modelMetrics}
      drivers2026={driverStandings2026}
      constructors2026={constructorStandings2026}
      round={SEASON_2026_ROUND}
      next={SEASON_2026_NEXT}
      lapDist={lapDistribution}
      pace={paceProgression}
      fastestLap={fastestLap}
      medianLap={medianLap}
      corpus={corpusStats}
      nextRace={upcomingRaces2026[0]}
    />
  );
}
