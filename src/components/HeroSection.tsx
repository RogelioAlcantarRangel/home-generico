'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { getGradient } from '../utils';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  icon?: ReactNode;
  gradient: keyof typeof import('../utils').gradients;
  children?: ReactNode;
}

export function HeroSection({ title, subtitle, icon, gradient, children }: HeroSectionProps) {
  return (
    <section className={`relative min-h-screen flex items-center justify-center overflow-hidden ${getGradient(gradient)}`}>
      <div className="absolute inset-0 bg-black/30" />
      {children}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {icon && (
          <div className="flex justify-center mb-6">
            {icon}
          </div>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}