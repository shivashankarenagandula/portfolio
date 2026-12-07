'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Download, ArrowRight, Github, Linkedin, ExternalLink, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { personalInfo, navigation } from '../../data/portfolio';
import { cn } from '../../lib/utils';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 md:px-6 lg:px-8 pt-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
              </span>
              Open to Opportunities
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark-900 dark:text-white leading-tight mb-6"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl md:text-2xl text-primary-600 dark:text-primary-400 font-medium mb-6"
            >
              {personalInfo.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg md:text-xl text-dark-500 dark:text-dark-400 leading-relaxed mb-8 max-w-xl"
            >
              {personalInfo.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <Button
                size="lg"
                onClick={() => scrollToSection('resume')}
                className="group w-full sm:w-auto"
              >
                <Download className="h-5 w-5 mr-2" aria-hidden="true" />
                Download Resume
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('projects')}
                className="group w-full sm:w-auto"
              >
                View Projects
                <ArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex items-center justify-center lg:justify-start gap-6"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={cn(
                  'p-3 rounded-xl bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400',
                  'hover:bg-primary-100 dark:hover:bg-primary-900/30',
                  'hover:text-primary-600 dark:hover:text-primary-400',
                  'transition-all duration-200'
                )}
              >
                <Github className="h-6 w-6" aria-hidden="true" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={cn(
                  'p-3 rounded-xl bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400',
                  'hover:bg-primary-100 dark:hover:bg-primary-900/30',
                  'hover:text-primary-600 dark:hover:text-primary-400',
                  'transition-all duration-200'
                )}
              >
                <Linkedin className="h-6 w-6" aria-hidden="true" />
              </a>
              <a
                href={personalInfo.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className={cn(
                  'p-3 rounded-xl bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400',
                  'hover:bg-red-100 dark:hover:bg-red-900/30',
                  'hover:text-red-600 dark:hover:text-red-400',
                  'transition-all duration-200'
                )}
              >
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={cn(
                  'p-3 rounded-xl bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400',
                  'hover:bg-pink-100 dark:hover:bg-pink-900/30',
                  'hover:text-pink-600 dark:hover:text-pink-400',
                  'transition-all duration-200'
                )}
              >
                <Instagram className="h-6 w-6" aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
            className="relative hidden lg:flex justify-center"
          >
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-primary-600 rounded-full blur-3xl opacity-20" aria-hidden="true" />
              <Image
                src={`${process.env.NODE_ENV === 'production' ? '/portfolio' : ''}/profile.jpg`}
                alt={personalInfo.name}
                width={400}
                height={400}
                className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl border-4 border-white dark:border-dark-800"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <svg className="h-6 w-6 text-dark-400 dark:text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}