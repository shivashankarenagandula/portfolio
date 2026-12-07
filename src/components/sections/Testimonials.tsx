'use client';

import { motion } from 'framer-motion';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent } from '@/components/ui/Card';
import { testimonials } from '@/data/portfolio';
import { Quote } from 'lucide-react';

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-white dark:bg-dark-950">
      <SectionHeader
        title="What People Say"
        description="Feedback from students and collaborators."
      />
      <div className="grid md:grid-cols-2 gap-8">
        {testimonials.map((t, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Card variant="outlined" padding="lg" className="h-full">
              <CardContent>
                <Quote className="h-8 w-8 text-primary-500 mb-4" />
                <p className="text-dark-600 dark:text-dark-300 mb-6 italic">"{t.content}"</p>
                <div>
                  <p className="font-bold text-dark-900 dark:text-white">{t.name}</p>
                  <p className="text-sm text-primary-600 dark:text-primary-400">{t.role}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}