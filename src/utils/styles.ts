// Gradientes comunes para secciones hero
export const gradients = {
  generation: 'from-blue-600 via-green-600 to-yellow-600',
  transmission: 'from-blue-600 via-cyan-600 to-teal-600',
  storage: 'from-purple-600 via-blue-600 to-indigo-600',
  solar: 'from-yellow-400 via-orange-500 to-red-500',
  wind: 'from-cyan-400 via-blue-500 to-indigo-600',
  hydro: 'from-blue-600 via-cyan-600 to-teal-600',
  thermal: 'from-red-500 via-orange-600 to-yellow-600',
  nuclear: 'from-indigo-600 via-purple-700 to-blue-800',
  batteries: 'from-green-500 via-blue-500 to-purple-500',
  pumpedHydro: 'from-blue-500 via-cyan-500 to-teal-500',
  thermalStorage: 'from-red-500 via-orange-500 to-yellow-500',
  chemical: 'from-purple-500 via-indigo-500 to-blue-500'
} as const;

// Colores de fondo para secciones
export const backgrounds = {
  white: 'bg-white dark:bg-gray-900',
  gray: 'bg-gray-50 dark:bg-gray-800',
  blue: 'bg-blue-50 dark:bg-blue-900/20'
} as const;

// Clases de animación comunes
export const animations = {
  fadeInUp: 'animate-fade-in-up',
  pulse: 'animate-pulse',
  spin: 'animate-spin'
} as const;

// Funciones de utilidad para clases dinámicas
export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

// Generar clases de gradiente dinámicamente
export const getGradient = (type: keyof typeof gradients): string => {
  return `bg-gradient-to-br ${gradients[type]}`;
};

// Generar clases de fondo dinámicamente
export const getBackground = (type: keyof typeof backgrounds): string => {
  return backgrounds[type];
};