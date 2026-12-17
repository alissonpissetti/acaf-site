import { CompactChipStrip } from '../components/CompactChipStrip';

const MODALITIES = [
  'musculação',
  'pilates',
  'yoga',
  'funcional',
  'crossfit',
  'natação',
  'dança',
  'lutas',
  'hidroginástica',
  'bike indoor',
  'fitdance',
  'boxe',
  'muay thai',
  'jiu-jitsu',
  'beach tennis',
  'tênis',
  'corrida',
  'calistenia',
  'escalada',
  'alongamento',
  'personal trainer',
] as const;

export function ModalitiesSection() {
  return (
    <CompactChipStrip
      ariaLabel="Modalidades"
      lead="Vale:"
      items={MODALITIES}
      initialCount={8}
      moreLabel={(n) => `+${n} modalidades`}
      accentLabel="e o seu jeito"
    />
  );
}
