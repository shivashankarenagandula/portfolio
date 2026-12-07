'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { experience } from '@/data/portfolio';
import { Code, GraduationCap, Users } from 'lucide-react';

const typeIcons = {
  internship: { icon: Code, label: 'Internship', color: 'primary' },
  fulltime: { icon: GraduationCap, label: 'Full-time', color: 'green' },
  freelance: { icon: Users, label: 'Freelance', color: 'purple' },
};

export function Experience() {
  return (
    <div className="bg-dark-50 dark:bg-dark-950 p-6 rounded-lg mb-8">
      <h2 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">Professional Experience</h2>
      <div className="space-y-8">
        {experience.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            className="relative pl-16"
          >
            <div className="absolute left-0 top-4">
              <div className="w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-dark-950 shadow-lg" />
            </div>

            <div className="rounded-xl bg-white dark:bg-dark-800 p-4 border border-dark-200 dark:border-dark-700 hover:shadow-xl transition-shadow duration-300">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-dark-900 dark:text-white">{job.role}</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mt-1">{job.company}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="px-3 py-1 rounded-full bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 text-sm font-medium whitespace-nowrap">
                    {job.duration}
                  </span>
                  <Badge variant="outline" size="sm">
                    <Code className="h-3 w-3 mr-1" aria-hidden="true" />
                    {typeIcons.internship.label}
                  </Badge>
                </div>
              </div>

              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-6">{job.description}</p>

              <div className="mb-6">
                <h4 className="font-semibold text-dark-900 dark:text-white mb-3">Key Achievements</h4>
                <ul className="space-y-2">
                  {job.achievements && job.achievements.length > 0 ? (
                    job.achievements.map((achievement, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.05, duration: 0.3 }}
                        className="flex items-start gap-3 text-dark-600 dark:text-dark-300"
                      >
                        <svg className="flex-shrink-0 h-5 w-5 text-primary-500 mt-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>{achievement}</span>
                      </motion.li>
                    ))
                  ) : (
                    <li className="text-dark-500 dark:text-dark-300">No achievements listed</li>
                  )}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}