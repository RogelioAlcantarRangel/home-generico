import { Section } from './Section';
import type { StatItem } from '../data/generation';

interface StatsSectionProps {
  title: string;
  subtitle: string;
  stats: StatItem[];
}

export function StatsSection({ title, subtitle, stats }: StatsSectionProps) {
  return (
    <Section title={title} subtitle={subtitle} background="blue">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <div className={`w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 ${stat.color.replace('text-', 'bg-')}`}>
              <span className="text-white text-lg">{stat.icon}</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</div>
            <div className="text-blue-100 font-semibold">{stat.label}</div>
            <div className="text-blue-200 text-sm">{stat.description}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}