'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { projects } from '@/data/portfolio';
import { Github, ExternalLink, Database, Cloud, Cpu, Zap, Filter } from 'lucide-react';

const categoryIcons = {
  'data-engineering': { icon: Database, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
  'ml': { icon: Cpu, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
  'fullstack': { icon: Zap, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
  'automation': { icon: Cloud, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' },
};

const categoryLabels: Record<string, string> = {
  'all': 'All',
  'data-engineering': 'Data Engineering',
  'ml': 'Machine Learning',
  'fullstack': 'Full Stack',
  'automation': 'Automation',
};

export function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <Section id="projects" className="bg-white dark:bg-dark-950">
      <SectionHeader
        title="Featured Projects"
        description="Real-world projects showcasing my data engineering, machine learning, and full-stack development skills."
      />

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {Object.keys(categoryLabels).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === cat
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-dark-200 dark:hover:bg-dark-700'
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const catIcon = categoryIcons[project.category as keyof typeof categoryIcons] || categoryIcons['data-engineering'];

  return (
    <Card variant="outlined" padding="none" className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-6 pb-0">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <catIcon.icon className={`${catIcon.color} h-5 w-5`} aria-hidden="true" />
              <Badge variant="outline" size="sm" className={catIcon.bg}>
                {categoryLabels[project.category] || project.category}
              </Badge>
            </div>
            <CardTitle className="text-xl">{project.title}</CardTitle>
            {project.duration && (
              <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{project.duration}</p>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 pt-0">
        <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 5).map((tech, idx) => (
            <Badge key={tech} variant="secondary" size="sm">{tech}</Badge>
          ))}
          {project.technologies.length > 5 && (
            <Badge variant="outline" size="sm">+{project.technologies.length - 5}</Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="px-6 pb-6">
        <div className="flex items-center gap-3 w-full">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-all text-sm font-medium"
            >
              <Github className="h-4 w-4" />
              Code
            </a>
          )}
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-all text-sm font-medium"
            >
              <ExternalLink className="h-4 w-4" />
              Demo
            </a>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}