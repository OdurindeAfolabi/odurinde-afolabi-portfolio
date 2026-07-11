import { useState } from 'react'
import { Section } from './Section'
import { SpotlightCard } from './ui/SpotlightCard'
import { projects, type Project } from '../data/content'

function AppleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.25-.84-.76-.84-1.35m13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27m3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31M6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  )
}

const linkClass =
  'inline-flex items-center gap-1.5 rounded-full border border-[#1c2940] bg-[#0b1220] px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-[#6366f1]/60 hover:text-white'

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {project.website && (
        <a href={project.website} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <GlobeIcon /> Visit site
        </a>
      )}
      {project.appStore && (
        <a href={project.appStore} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <AppleIcon /> App Store
        </a>
      )}
      {project.playStore && (
        <a href={project.playStore} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <PlayIcon /> Play Store
        </a>
      )}
    </div>
  )
}

function ProjectImage({ project, failed, onError }: { project: Project; failed: boolean; onError: () => void }) {
  if (!project.image || failed) {
    return (
      <span className="font-display text-4xl font-bold text-slate-700">{project.name.slice(0, 2)}</span>
    )
  }
  return (
    <>
      {/* Blurred cover as backdrop so portrait screenshots never crop awkwardly */}
      <img
        src={project.image}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-30 blur-xl"
      />
      <img
        src={project.image}
        alt={project.name}
        onError={onError}
        className="relative h-full w-auto rounded-lg object-contain py-3 transition-transform duration-500 group-hover:scale-[1.04]"
      />
    </>
  )
}

export function Projects() {
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set())
  const markError = (id: string) => setImageErrors((prev) => new Set(prev).add(id))

  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <Section
      id="projects"
      kicker="03 · Projects"
      title="Things I've built"
      subtitle="Production apps on the App Store, Play Store, and the web."
    >
      {featured && (
        <SpotlightCard
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="gradient-ring group mb-10 grid overflow-hidden rounded-2xl bg-[#0e1626]/90 backdrop-blur-sm md:grid-cols-2"
        >
          <div className="relative flex min-h-56 items-center justify-center overflow-hidden bg-[#0b1220] md:min-h-full">
            <img
              src={featured.image}
              alt={featured.name}
              onError={() => markError(featured.id)}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e1626]/60 to-transparent md:bg-gradient-to-r" />
          </div>
          <div className="relative flex flex-col justify-center p-8 md:p-10">
            {featured.highlight && (
              <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#6366f1]/40 bg-[#6366f1]/10 px-3 py-1 text-xs font-medium text-[#c7d2fe]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#818cf8]" />
                {featured.highlight}
              </span>
            )}
            <h3 className="font-display mb-3 text-2xl font-bold text-white md:text-3xl">
              {featured.name}
            </h3>
            <p className="mb-6 leading-relaxed text-slate-400">{featured.description}</p>
            <div className="mb-6 flex flex-wrap gap-2">
              {featured.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-[#6366f1]/10 px-3 py-1 text-xs font-medium text-[#a5b4fc]">
                  {tag}
                </span>
              ))}
            </div>
            <ProjectLinks project={featured} />
          </div>
        </SpotlightCard>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((project, i) => (
          <SpotlightCard
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            whileHover={{ y: -6 }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#1c2940] bg-[#0e1626]/80 backdrop-blur-sm transition-colors hover:border-[#6366f1]/40"
          >
            <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#0b1220]">
              <ProjectImage
                project={project}
                failed={imageErrors.has(project.id)}
                onError={() => markError(project.id)}
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{project.name}</h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>
              <div className="mb-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-[#6366f1]/10 px-2.5 py-0.5 text-xs text-[#a5b4fc]">
                    {tag}
                  </span>
                ))}
              </div>
              <ProjectLinks project={project} />
            </div>
          </SpotlightCard>
        ))}
      </div>
    </Section>
  )
}
