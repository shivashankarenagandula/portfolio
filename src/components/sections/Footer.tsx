'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, ArrowUp, Mail, MapPin, Instagram } from 'lucide-react';
import { personalInfo, navigation } from '../../data/portfolio';
import { cn } from '../../lib/utils';

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 dark:bg-dark-950 border-t border-dark-800 dark:border-dark-800">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <h3 className="text-2xl font-bold text-white mb-4">{personalInfo.name}</h3>
            <p className="text-dark-400 leading-relaxed mb-6">
              {personalInfo.title} passionate about building scalable data pipelines,
              machine learning solutions, and teaching the next generation of engineers.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={cn(
                  'p-2 rounded-lg bg-dark-800 text-dark-400',
                  'hover:bg-primary-900/30 hover:text-primary-400',
                  'transition-all duration-200'
                )}
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={cn(
                  'p-2 rounded-lg bg-dark-800 text-dark-400',
                  'hover:bg-primary-900/30 hover:text-primary-400',
                  'transition-all duration-200'
                )}
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={cn(
                  'p-2 rounded-lg bg-dark-800 text-dark-400',
                  'hover:bg-pink-900/30 hover:text-pink-400',
                  'transition-all duration-200'
                )}
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={personalInfo.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className={cn(
                  'p-2 rounded-lg bg-dark-800 text-dark-400',
                  'hover:bg-red-900/30 hover:text-red-400',
                  'transition-all duration-200'
                )}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className={cn(
                  'p-2 rounded-lg bg-dark-800 text-dark-400',
                  'hover:bg-primary-900/30 hover:text-primary-400',
                  'transition-all duration-200'
                )}
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            aria-label="Footer navigation"
          >
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3" role="list">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-dark-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h4 className="font-semibold text-white mb-4">Skills</h4>
            <div className="flex flex-wrap gap-2">
              {['Azure Data Factory', 'PySpark', 'Databricks', 'ADLS Gen2', 'Medallion Architecture', 'ETL/ELT', 'Django', 'React', 'Python', 'SQL'].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full bg-dark-800 text-dark-300 text-xs hover:bg-primary-900/30 hover:text-primary-400 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <address className="not-italic text-dark-400 space-y-3">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary-400" aria-hidden="true" />
                <a href={`mailto:${personalInfo.email}`} className="hover:text-primary-400 transition-colors">
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary-400" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Github className="h-4 w-4 text-primary-400" aria-hidden="true" />
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors">
                  GitHub Profile
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Linkedin className="h-4 w-4 text-primary-400" aria-hidden="true" />
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors">
                  LinkedIn Profile
                </a>
              </div>
            </address>
          </motion.div>
        </div>

        <div className="pt-8 border-t border-dark-800">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-dark-500 text-sm"
            >
              © {currentYear} {personalInfo.name}. All rights reserved.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-500 hover:text-primary-400 transition-colors text-sm"
              >
                GitHub
              </a>
              <span className="text-dark-700 dark:text-dark-800">·</span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-500 hover:text-primary-400 transition-colors text-sm"
              >
                LinkedIn
              </a>
              <span className="text-dark-700 dark:text-dark-800">·</span>
              <a
                href="#hero"
                className="text-dark-500 hover:text-primary-400 transition-colors text-sm"
              >
                Back to Top
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={scrollToTop}
          className={cn(
            'fixed bottom-8 right-8 z-50',
            'p-3 rounded-full bg-primary-600 text-white',
            'hover:bg-primary-700 hover:shadow-lg',
            'transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-dark-900',
            'shadow-lg'
          )}
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      )}
    </footer>
  );
}