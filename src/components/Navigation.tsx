'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap, ChevronDown } from 'lucide-react';

const navigationItems = [
  {
    title: 'Inicio',
    href: '/',
  },
  {
    title: 'Generación',
    href: '/generacion',
    subItems: [
      { title: 'Hidroeléctrica', href: '/generacion/hidroelectrica' },
      { title: 'Solar', href: '/generacion/solar' },
      { title: 'Eólica', href: '/generacion/eolica' },
      { title: 'Térmica', href: '/generacion/termica' },
      { title: 'Nuclear', href: '/generacion/nuclear' },
    ],
  },
  {
    title: 'Transmisión',
    href: '/transmision',
    subItems: [
      { title: 'Redes de Alta Tensión', href: '/transmision/alta-tension' },
      { title: 'Subestaciones', href: '/transmision/subestaciones' },
      { title: 'Distribución', href: '/transmision/distribucion' },
    ],
  },
  {
    title: 'Almacenamiento',
    href: '/almacenamiento',
    subItems: [
      { title: 'Baterías', href: '/almacenamiento/baterias' },
      { title: 'Hidráulico', href: '/almacenamiento/hidraulico' },
      { title: 'Térmico', href: '/almacenamiento/termico' },
      { title: 'Química', href: '/almacenamiento/quimica' },
    ],
  },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm"
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="flex items-center space-x-2 focus-visible rounded-md p-1"
            aria-label="Ir a la página principal"
          >
            <Zap className="h-8 w-8 text-blue-600" aria-hidden="true" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              Sistema Eléctrico
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <div key={item.title} className="relative">
                {item.subItems ? (
                  <div
                    onMouseEnter={() => setActiveDropdown(item.title)}
                    onMouseLeave={() => setActiveDropdown(null)}
                    className="relative"
                  >
                    <button
                      className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible rounded-md px-2 py-1"
                      aria-expanded={activeDropdown === item.title ? "true" : "false"}
                      aria-haspopup="true"
                      aria-label={`Menú ${item.title}`}
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${activeDropdown === item.title ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence>
                      {activeDropdown === item.title && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50"
                          role="menu"
                          aria-label={`Submenú ${item.title}`}
                        >
                          {item.subItems.map((subItem) => (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible"
                              role="menuitem"
                            >
                              {subItem.title}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible rounded-md px-2 py-1"
                  >
                    {item.title}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 focus-visible"
            aria-expanded={isOpen ? "true" : "false"}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-200 dark:border-gray-700"
              role="menu"
              aria-label="Menú móvil"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navigationItems.map((item) => (
                  <div key={item.title}>
                    {item.subItems ? (
                      <div>
                        <div className="px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300" role="menuitem">
                          {item.title}
                        </div>
                        <div className="pl-6 space-y-1" role="menu" aria-label={`Submenú ${item.title}`}>
                          {item.subItems.map((subItem) => (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible rounded-md"
                              onClick={closeMenu}
                              role="menuitem"
                            >
                              {subItem.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible rounded-md"
                        onClick={closeMenu}
                        role="menuitem"
                      >
                        {item.title}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}