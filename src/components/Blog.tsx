import { Section } from './Section'
import { SpotlightCard } from './ui/SpotlightCard'
import { blogPosts, site } from '../data/content'

export function Blog() {
  return (
    <Section id="blog" kicker="06 · Writing" title="Blog" subtitle="Posts and updates I share on LinkedIn.">
      <div className="grid gap-5 md:grid-cols-2">
        {blogPosts.length > 0 ? (
          blogPosts.map((post, i) => (
            <SpotlightCard
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl border border-[#1c2940] bg-[#0e1626]/80 backdrop-blur-sm transition-colors hover:border-[#6366f1]/40"
            >
              <a href={post.url} target="_blank" rel="noopener noreferrer" className="block p-6">
                <span className="rounded-full bg-[#6366f1]/10 px-2.5 py-0.5 text-xs font-medium text-[#a5b4fc]">
                  {post.tag}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-white">{post.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{post.excerpt}</p>
                <p className="mt-3 font-mono text-xs text-slate-500">{post.date}</p>
                <span className="mt-3 inline-block text-sm font-medium text-[#a5b4fc]">
                  Read on LinkedIn →
                </span>
              </a>
            </SpotlightCard>
          ))
        ) : (
          <SpotlightCard
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-full rounded-2xl border border-[#1c2940] bg-[#0e1626]/80 backdrop-blur-sm transition-colors hover:border-[#6366f1]/40"
          >
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="block p-10 text-center">
              <p className="mb-3 text-slate-400">I share technical posts and updates on LinkedIn.</p>
              <span className="font-medium text-[#a5b4fc]">Read my posts on LinkedIn →</span>
            </a>
          </SpotlightCard>
        )}
      </div>
    </Section>
  )
}
