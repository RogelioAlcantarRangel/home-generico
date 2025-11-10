import { ReactNode } from 'react';
import { Section } from './Section';

interface AdvantagesChallengesSectionProps {
  title: string;
  subtitle: string;
  advantages: ReactNode;
  challenges: ReactNode;
  background?: 'white' | 'gray';
}

export function AdvantagesChallengesSection({
  title,
  subtitle,
  advantages,
  challenges,
  background = 'white'
}: AdvantagesChallengesSectionProps) {
  return (
    <Section title={title} subtitle={subtitle} background={background}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
          <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Ventajas</h3>
          {advantages}
        </div>
        <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-6">
          <h3 className="text-xl font-bold text-red-800 dark:text-red-400 mb-4">Desafíos</h3>
          {challenges}
        </div>
      </div>
    </Section>
  );
}