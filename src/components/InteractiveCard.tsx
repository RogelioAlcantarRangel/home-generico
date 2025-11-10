'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';

interface InteractiveCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
  stats?: string;
  isExternal?: boolean;
}

export function InteractiveCard({
  title,
  description,
  icon,
  href,
  color,
  stats,
  isExternal = false
}: InteractiveCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <Link
        href={href}
        className="block focus-visible focus:ring-4 focus:ring-blue-300 rounded-2xl"
        aria-label={`Explorar ${title}${stats ? ` - ${stats}` : ''}`}
      >
        <motion.div
          whileHover={{ y: -8, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={`relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 h-full`}
        >
          {/* Background gradient on hover */}
          <motion.div
            className={`absolute inset-0 ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
            aria-hidden="true"
          />

          {/* Animated border */}
          <motion.div
            className={`absolute inset-0 rounded-2xl ${color} opacity-0`}
            animate={isHovered ? { opacity: 0.3, scale: 1.05 } : { opacity: 0, scale: 1 }}
            transition={{ duration: 0.3 }}
            aria-hidden="true"
          />

          <div className="relative p-8">
            {/* Icon */}
            <motion.div
              animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className={`inline-flex items-center justify-center w-16 h-16 rounded-xl ${color} text-white mb-6`}
              aria-hidden="true"
            >
              {icon}
            </motion.div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              {description}
            </p>

            {/* Stats */}
            {stats && (
              <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-4" aria-label={`Estadísticas: ${stats}`}>
                {stats}
              </div>
            )}

            {/* CTA */}
            <motion.div
              animate={isHovered ? { x: 5 } : { x: 0 }}
              className="flex items-center text-blue-600 dark:text-blue-400 font-semibold group-hover:text-blue-700 dark:group-hover:text-blue-300"
              aria-hidden="true"
            >
              <span>Explorar</span>
              {isExternal ? (
                <ExternalLink className="ml-2 h-4 w-4" />
              ) : (
                <ArrowRight className="ml-2 h-4 w-4" />
              )}
            </motion.div>
          </div>

          {/* Hover effect overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12"
            initial={{ x: "-100%" }}
            animate={isHovered ? { x: "100%" } : { x: "-100%" }}
            transition={{ duration: 0.6 }}
            aria-hidden="true"
          />
        </motion.div>
      </Link>
    </motion.div>
  );
}