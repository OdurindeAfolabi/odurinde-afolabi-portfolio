import { motion } from 'framer-motion'
import { Section } from './Section'
import { blogPosts } from '../data/content'

export function Blog() {
  return (
    <Section id="blog" title="Blog" subtitle="Technical posts (coming soon).">
      <div className="grid gap-4 md:grid-cols-2">
        {blogPosts.map((post, i) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl border border-slate-800 bg-[#1a2234] p-6"
          >
            <span className="text-xs text-[#3b82f6]">{post.tag}</span>
            <h3 className="text-lg font-semibold text-white mt-1">{post.title}</h3>
            <p className="text-sm text-slate-400 mt-2">{post.excerpt}</p>
            <p className="text-xs text-slate-500 mt-2">{post.date}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
