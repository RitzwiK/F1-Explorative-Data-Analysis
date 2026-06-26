import ConstructorsClient from '@/components/ConstructorsClient';
import { constructorsByYear, constructorTitles } from '@/lib/data';
import { constructorCards } from '@/lib/content';

export default function Page() {
  return <ConstructorsClient byYear={constructorsByYear} titles={constructorTitles} cards={constructorCards} />;
}
