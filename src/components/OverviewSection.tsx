import { ReactNode } from 'react';
import { Section } from './Section';

interface OverviewSectionProps {
  title: string;
  subtitle: string;
  content: ReactNode;
  sidebar: ReactNode;
  background?: 'white' | 'gray';
}

export function OverviewSection({ title, subtitle, content, sidebar, background = 'white' }: OverviewSectionProps) {
  return (
    <Section title={title} subtitle={subtitle} background={background}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          {content}
        </div>
        {sidebar}
      </div>
    </Section>
  );
}