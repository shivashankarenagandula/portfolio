'use client';

import { motion } from 'framer-motion';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { education, certifications, activities } from '../../data/portfolio';
import { Award, BookOpen, Youtube, Code } from 'lucide-react';

export function Education() {
  return (
    <Section id="education" className="bg-dark-50 dark:bg-dark-950">
      <SectionHeader
        title="Education & Certifications"
        description="My academic background and professional certifications."
      />

      <div className="space-y-16">
        <div>
          <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-8 flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary-500" aria-hidden="true" />
            Education
          </h3>
          <div className="max-w-3xl mx-auto space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="relative pl-8 border-l-2 border-primary-200 dark:border-primary-800"
              >
                <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-dark-950" />
                <Card variant="outlined" padding="lg">
                  <CardContent>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-dark-900 dark:text-white">{edu.degree}</h4>
                        <p className="text-primary-600 dark:text-primary-400 font-medium mt-1">{edu.institution}</p>
                      </div>
                      <div className="text-right sm:text-left flex-shrink-0">
                        <span className="px-4 py-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium">
                          {edu.duration}
                        </span>
                        <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{edu.location}</p>
                      </div>
                    </div>

                    {edu.cgpa && (
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-50 dark:bg-green-900/20 mb-4">
                        <Award className="h-5 w-5 text-green-600 dark:text-green-400" aria-hidden="true" />
                        <span className="font-medium text-green-700 dark:text-green-300">CGPA: {edu.cgpa}</span>
                      </div>
                    )}

                    {edu.relevantCoursework && (
                      <div>
                        <p className="text-sm font-medium text-dark-500 dark:text-dark-400 mb-3">Relevant Coursework</p>
                        <div className="flex flex-wrap gap-2">
                          {edu.relevantCoursework.map((course) => (
                            <Badge key={course} variant="secondary" size="sm">
                              {course}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-8 flex items-center gap-2">
            <Award className="h-6 w-6 text-primary-500" aria-hidden="true" />
            Certifications
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card variant="outlined" padding="lg" className="h-full transition-all duration-300 hover:shadow-lg hover:border-primary-300 dark:hover:border-primary-700">
                  <CardContent>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30">
                        <Award className="h-6 w-6 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-dark-900 dark:text-white mb-1">{cert.name}</h4>
                        <p className="text-sm text-dark-500 dark:text-dark-400 mb-3">{cert.issuer}</p>
                        <Badge
                          variant={cert.status === 'In Progress' ? 'warning' : 'success'}
                          size="sm"
                        >
                          {cert.status}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-8 flex items-center gap-2">
            <Code className="h-6 w-6 text-primary-500" aria-hidden="true" />
            Activities & Community
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {activities.map((activity, index) => (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card variant="outlined" padding="lg" className="h-full">
                  <CardContent>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30">
                        {activity.url?.includes('youtube') ? (
                          <Youtube className="h-6 w-6 text-red-600 dark:text-red-400" aria-hidden="true" />
                        ) : (
                          <Code className="h-6 w-6 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-dark-900 dark:text-white mb-2">{activity.title}</h4>
                        <p className="text-dark-600 dark:text-dark-300 text-sm mb-4">{activity.description}</p>
                        {activity.url && (
                          <a
                            href={activity.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
                          >
                            View Details
                            <span className="h-4 w-4" aria-hidden="true">→</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}