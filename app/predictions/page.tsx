import PredictionsClient from '@/components/PredictionsClient';
import { driverPredictions, constructorPredictions, modelMetrics, modelCoefs, modelComparison, origComparison } from '@/lib/data';

export default function Page() {
  return <PredictionsClient drivers={driverPredictions} constructors={constructorPredictions}
    metrics={modelMetrics} coefs={modelCoefs} comparison={modelComparison} origComparison={origComparison} />;
}
