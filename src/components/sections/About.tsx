'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Target, Lightbulb, Code, BookOpen } from 'lucide-react';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent } from '@/components/ui/Card';
import { personalInfo, education } from '../../data/portfolio';

const stats = [
  { icon: GraduationCap, value: '2026', label: 'Graduation Year' },
  { icon: Target, value: '5+', label: 'Projects Built' },
  { icon: Lightbulb, value: '8', label: 'Technologies Mastered' },
  { icon: Code, value: '2', label: 'Internships' },
];

const highlights = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'B.Tech in CSE (Data Science) from Malla Reddy College of Engineering with 7.7 CGPA. Strong foundation in ML, Data Structures, DBMS, and Cloud Computing.',
  },
  {
    icon: Target,
    title: 'Data Engineering Focus',
    description: 'Specialized in Azure Data Factory, ADLS Gen2, Databricks, PySpark, and Medallion Architecture. Built metadata-driven ETL pipelines for production use cases.',
  },
  {
    icon: Lightbulb,
    title: 'Entrepreneurship',
    description: 'Founded Tutoro, a hyperlocal home tuition platform serving 8 Hyderabad localities with 40+ tutors and 60+ bookings. Full-stack development with Django, React, and PostgreSQL.',
  },
  {
    icon: BookOpen,
    title: 'Teaching & Community',
    description: 'Technical Trainer at AVR R&D teaching ML/AI, RAG, and Generative AI to 60+ students. Run ShivaDataBuzz YouTube channel with Azure Data Engineering tutorials in Telugu.',
  },
];

export function About() {
  return (
    <Section id="about" className="bg-dark-50 dark:bg-dark-950">
      <SectionHeader
        title="About Me"
        description="Learn more about my background, expertise, and what drives me as a data engineer."
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid lg:grid-cols-3 gap-8 mb-16"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="text-center p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700"
          >
            <stat.icon className="h-10 w-10 text-primary-600 dark:text-primary-400 mx-auto mb-3" aria-hidden="true" />
            <div className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-white">{stat.value}</div>
            <div className="text-dark-500 dark:text-dark-400 mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-6 mb-16"
      >
        {highlights.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Card variant="outlined" padding="lg">
              <CardContent>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30">
                    <item.icon className="h-6 w-6 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-2">{item.title}</h3>
                    <p className="text-dark-500 dark:text-dark-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-2xl font-bold text-dark-900 dark:text-white mb-6 text-center">Education</h3>
        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="relative pl-8 border-l-2 border-primary-200 dark:border-primary-800"
            >
              <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-dark-950" />
              <div className="bg-white dark:bg-dark-800 rounded-xl p-6 border border-dark-200 dark:border-dark-700">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <h4 className="text-xl font-semibold text-dark-900 dark:text-white">{edu.degree}</h4>
                  <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">{edu.duration}</span>
                </div>
                <p className="text-dark-600 dark:text-dark-300 font-medium mb-2">{edu.institution}</p>
                <p className="text-sm text-dark-400 dark:text-dark-500 mb-3">{edu.location}</p>
                {edu.cgpa && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium">
                    CGPA: {edu.cgpa}
                  </span>
                )}
                {edu.relevantCoursework && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {edu.relevantCoursework.map((course) => (
                      <span
                        key={course}
                        className="px-2.5 py-1 rounded-full bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 text-sm"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}