import { useState } from 'react'
import { motion } from 'framer-motion'
import { Section } from './Section'
import { projects } from '../data/content'

export function Projects() {
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set())

  const showPlaceholder = (project: (typeof projects)[0]) =>
    !project.image || imageErrors.has(project.id)

  return (
    <Section id="projects" title="Projects" subtitle="Mobile apps I've built or contributed to.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="group rounded-xl border border-slate-800 bg-[#1a2234] overflow-hidden hover:border-[#3b82f6]/40 hover:shadow-lg hover:shadow-[#3b82f6]/10 transition-all"
          >
            <div className="aspect-video bg-slate-800/50 flex items-center justify-center">
              {showPlaceholder(project) ? (
                <span className="text-4xl text-slate-600 font-bold">{project.name.slice(0, 2)}</span>
              ) : (
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover"
                  onError={() => setImageErrors((prev) => new Set(prev).add(project.id))}
                />
              )}
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-white mb-2">{project.name}</h3>
              <p className="text-slate-400 text-sm mb-4 line-clamp-2">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                {project.appStore && (
                  <a
                    href={project.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#3b82f6] hover:underline"
                  >
                    App Store
                  </a>
                )}
                {project.playStore && (
                  <a
                    href={project.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#3b82f6] hover:underline"
                  >
                    Play Store
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
