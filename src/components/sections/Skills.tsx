'use client';

import { motion } from 'framer-motion';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { skills } from '../../data/portfolio';

const skillCategories = [
  {
    key: 'programming',
    title: 'Programming Languages',
    icon: '💻',
    description: 'Core languages and frameworks I use daily for development and data engineering.',
  },
  {
    key: 'azure',
    title: 'Azure Cloud Services',
    icon: '☁️',
    description: 'Azure data services for building scalable data pipelines and analytics solutions.',
  },
  {
    key: 'dataEngineering',
    title: 'Data Engineering',
    icon: '🔧',
    description: 'End-to-end data pipeline design, ETL/ELT processes, and data architecture patterns.',
  },
  {
    key: 'bigData',
    title: 'Big Data Technologies',
    icon: '📊',
    description: 'Distributed computing frameworks for large-scale data processing.',
  },
  {
    key: 'visualization',
    title: 'Visualization & Analytics',
    icon: '📈',
    description: 'Tools for data visualization, reporting, and business intelligence.',
  },
  {
    key: 'tools',
    title: 'Tools & Development Practices',
    icon: '🛠️',
    description: 'Development tools, databases, and engineering practices I work with.',
  },
  {
    key: 'learning',
    title: 'Currently Learning',
    icon: '🌱',
    description: 'Emerging technologies I\'m actively exploring and building with.',
  },
];

export function Skills() {
  return (
    <Section id="skills" className="bg-white dark:bg-dark-950">
      <SectionHeader
        title="Technical Skills"
        description="Technologies and tools I work with, organized by domain expertise."
      />

      <div className="space-y-12">
        {skillCategories.map((category, catIndex) => {
          const categorySkills = skills[category.key as keyof typeof skills] || [];
          return (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl" aria-hidden="true">{category.icon}</span>
                <div>
                  <h3 className="text-2xl font-bold text-dark-900 dark:text-white">{category.title}</h3>
                  <p className="text-dark-500 dark:text-dark-400">{category.description}</p>
                </div>
              </div>

              <Card variant="outlined" padding="lg">
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {categorySkills.map((skill, index) => (
                      <motion.span
                        key={`${category.key}-${index}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.03, duration: 0.3 }}
                      >
                        <Badge
                          variant={skill.proficient ? 'primary' : 'outline'}
                          size="md"
                          className="gap-1.5"
                        >
                          {skill.name}
                          {!skill.proficient && (
                            <span className="text-xs opacity-75">(Learning)</span>
                          )}
                        </Badge>
                      </motion.span>
                    ))}
                  </div>

                  {category.key === 'programming' && (
                    <div className="mt-6 pt-6 border-t border-dark-200 dark:border-dark-700">
                      <p className="text-sm text-dark-500 dark:text-dark-400 mb-3">Key Libraries & Frameworks:</p>
                      <div className="flex flex-wrap gap-2">
                        {skills.programming.flatMap((s) => s.libraries || []).map((lib, index) => (
                          <motion.span
                            key={`lib-${index}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.02, duration: 0.3 }}
                          >
                            <Badge variant="secondary" size="sm">
                              {lib}
                            </Badge>
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}