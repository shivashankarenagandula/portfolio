'use client';

import { motion } from 'framer-motion';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { personalInfo, experience, projects, skills, education, certifications } from '../../data/portfolio';
import { Download, FileText, CheckCircle, ExternalLink } from 'lucide-react';

export function Resume() {
  const downloadResume = () => {
    const link = document.createElement('a');
    const basePath = process.env.NODE_ENV === 'production' ? '/portfolio' : '';
    link.href = `${basePath}/${personalInfo.resumeFilename}`;
    link.download = personalInfo.resumeFilename;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const viewResume = () => {
    const basePath = process.env.NODE_ENV === 'production' ? '/portfolio' : '';
    window.open(`${basePath}/${personalInfo.resumeFilename}`, '_blank');
  };

  return (
    <Section id="resume" className="bg-white dark:bg-dark-950">
      <SectionHeader
        title="Resume"
        description="Download or preview my professional resume with complete details."
      />

      <div className="grid lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-1"
        >
          <Card variant="elevated" padding="lg" className="sticky top-24">
            <CardHeader>
              <CardTitle className="text-xl">Resume Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                size="lg"
                className="w-full justify-center gap-2"
                onClick={downloadResume}
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                Download PDF
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full justify-center gap-2"
                onClick={viewResume}
              >
                <FileText className="h-5 w-5" aria-hidden="true" />
                View in Browser
              </Button>

              <div className="pt-4 border-t border-dark-200 dark:border-dark-700 space-y-3">
                <p className="text-sm font-medium text-dark-900 dark:text-white">Quick Stats</p>
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20">
                    <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">{experience.length}</div>
                    <div className="text-xs text-dark-500 dark:text-dark-400">Experience</div>
                  </div>
                  <div className="p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20">
                    <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">{projects.filter(p => p.featured).length}</div>
                    <div className="text-xs text-dark-500 dark:text-dark-400">Featured Projects</div>
                  </div>
                  <div className="p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20">
                    <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      {Object.values(skills).flat().filter(s => s.proficient).length}
                    </div>
                    <div className="text-xs text-dark-500 dark:text-dark-400">Skills</div>
                  </div>
                  <div className="p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20">
                    <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">{certifications.length}</div>
                    <div className="text-xs text-dark-500 dark:text-dark-400">Certifications</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-dark-200 dark:border-dark-700">
                <p className="text-sm font-medium text-dark-900 dark:text-white mb-3">Core Competencies</p>
                <div className="flex flex-wrap gap-2">
                  {['Azure Data Factory', 'PySpark', 'Databricks', 'ADLS Gen2', 'Medallion Architecture', 'ETL/ELT', 'Django', 'React'].map((skill) => (
                    <Badge key={skill} variant="outline" size="sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="lg:col-span-2 space-y-8"
        >
          <Card variant="outlined" padding="lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl">{personalInfo.name}</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="primary" size="sm">
                    {personalInfo.title}
                  </Badge>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 mt-4 text-sm text-dark-500 dark:text-dark-400">
                <span className="flex items-center gap-1">📧 {personalInfo.email}</span>
                <span className="flex items-center gap-1">📱 {personalInfo.phone}</span>
                <span className="flex items-center gap-1">📍 {personalInfo.location}</span>
                <span className="flex items-center gap-1">
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-1">
                    GitHub
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </span>
                <span className="flex items-center gap-1">
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-1">
                    LinkedIn
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </span>
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-8">{personalInfo.summary}</p>

              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-4 flex items-center gap-2">
                    <span className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
                      <CheckCircle className="h-5 w-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                    </span>
                    Professional Experience
                  </h3>
                  <div className="space-y-4">
                    {experience.map((job) => (
                      <div key={job.id} className="pl-4 border-l-2 border-primary-200 dark:border-primary-800">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                          <div>
                            <p className="font-medium text-dark-900 dark:text-white">{job.role}</p>
                            <p className="text-primary-600 dark:text-primary-400 text-sm">{job.company}</p>
                          </div>
                          <span className="text-sm text-dark-500 dark:text-dark-400 whitespace-nowrap">{job.duration}</span>
                        </div>
                        <p className="text-sm text-dark-600 dark:text-dark-300">{job.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {job.technologies.slice(0, 5).map((tech) => (
                            <Badge key={tech} variant="secondary" size="sm">{tech}</Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-4 flex items-center gap-2">
                    <span className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
                      <CheckCircle className="h-5 w-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                    </span>
                    Featured Projects
                  </h3>
                  <div className="space-y-3">
                    {projects.filter(p => p.featured).map((project) => (
                      <div key={project.id} className="p-4 rounded-lg bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <p className="font-medium text-dark-900 dark:text-white">{project.title}</p>
                            <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{project.description}</p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {project.technologies.slice(0, 4).map((tech) => (
                                <Badge key={tech} variant="outline" size="sm">{tech}</Badge>
                              ))}
                            </div>
                          </div>
                          {project.url && (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
                            >
                              Live Demo
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-4 flex items-center gap-2">
                    <span className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
                      <CheckCircle className="h-5 w-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                    </span>
                    Education
                  </h3>
                  <div className="space-y-3">
                    {education.map((edu) => (
                      <div key={edu.id} className="p-4 rounded-lg bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700">
                        <p className="font-medium text-dark-900 dark:text-white">{edu.degree}</p>
                        <p className="text-sm text-primary-600 dark:text-primary-400">{edu.institution}</p>
                        <p className="text-sm text-dark-500 dark:text-dark-400">{edu.duration} • {edu.location}</p>
                        {edu.cgpa && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 text-xs font-medium mt-1">
                            CGPA: {edu.cgpa}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-4 flex items-center gap-2">
                    <span className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
                      <CheckCircle className="h-5 w-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                    </span>
                    Certifications
                  </h3>
                  <div className="space-y-2">
                    {certifications.map((cert) => (
                      <div key={cert.name} className="flex items-center justify-between p-3 rounded-lg bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700">
                        <span className="text-sm text-dark-900 dark:text-white">{cert.name}</span>
                        <Badge
                          variant={cert.status === 'In Progress' ? 'warning' : 'success'}
                          size="sm"
                        >
                          {cert.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}