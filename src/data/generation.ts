import { ReactNode } from 'react';

export interface StatItem {
  icon: ReactNode;
  value: string;
  label: string;
  description: string;
  color: string;
}

export interface TechnologyItem {
  title: string;
  description: string;
  icon: ReactNode;
  href: string;
  color: string;
  stats?: string;
}

export const generationStats: StatItem[] = [
  {
    icon: "📊",
    value: "29,000",
    label: "TWh Generados",
    description: "en 2023",
    color: "text-blue-500"
  },
  {
    icon: "🌍",
    value: "195",
    label: "Países",
    description: "con generación eléctrica",
    color: "text-green-500"
  },
  {
    icon: "📈",
    value: "3.1%",
    label: "Crecimiento Anual",
    description: "últimos 10 años",
    color: "text-yellow-500"
  },
  {
    icon: "⚡",
    value: "7,000+",
    label: "Plantas",
    description: "en operación global",
    color: "text-purple-500"
  }
];

export const generationTechnologies: TechnologyItem[] = [
  {
    title: "Hidroeléctrica",
    description: "La energía del agua en movimiento genera electricidad a través de turbinas conectadas a generadores.",
    icon: "💧",
    href: "/generacion/hidroelectrica",
    color: "bg-blue-500",
    stats: "15-16% de la generación global"
  },
  {
    title: "Solar",
    description: "Los paneles solares convierten la luz del sol directamente en energía eléctrica mediante el efecto fotovoltaico.",
    icon: "☀️",
    href: "/generacion/solar",
    color: "bg-yellow-500",
    stats: "5% de la generación global"
  },
  {
    title: "Eólica",
    description: "Las turbinas eólicas transforman la energía cinética del viento en energía mecánica y luego eléctrica.",
    icon: "🌪️",
    href: "/generacion/eolica",
    color: "bg-cyan-500",
    stats: "7% de la generación global"
  },
  {
    title: "Térmica",
    description: "La quema de combustibles fósiles produce vapor que mueve turbinas generadoras de electricidad.",
    icon: "🔥",
    href: "/generacion/termica",
    color: "bg-red-500",
    stats: "55-60% de la generación global"
  },
  {
    title: "Nuclear",
    description: "La fisión nuclear genera calor que se convierte en energía eléctrica a través de un proceso de vapor.",
    icon: "⚛️",
    href: "/generacion/nuclear",
    color: "bg-indigo-500",
    stats: "9-10% de la generación global"
  }
];