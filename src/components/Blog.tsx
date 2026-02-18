import { motion } from 'framer-motion'
import { Section } from './Section'
import { blogPosts, site } from '../data/content'

export function Blog() {
  return (
    <Section id="blog" title="Blog" subtitle="Posts from my LinkedIn.">
      <div className="grid gap-4 md:grid-cols-2">
        {blogPosts.length > 0 ? (
          blogPosts.map((post, i) => (
            <motion.a
              key={post.slug}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="block rounded-xl border border-slate-800 bg-[#1a2234] p-6 hover:border-[#3b82f6]/50 transition-colors"
            >
              <span className="text-xs text-[#3b82f6]">{post.tag}</span>
              <h3 className="text-lg font-semibold text-white mt-1">{post.title}</h3>
              <p className="text-sm text-slate-400 mt-2">{post.excerpt}</p>
              <p className="text-xs text-slate-500 mt-2">{post.date}</p>
              <span className="text-xs text-[#3b82f6] mt-2 inline-block">Read on LinkedIn →</span>
            </motion.a>
          ))
        ) : (
          <motion.a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-full rounded-xl border border-slate-800 bg-[#1a2234] p-8 text-center hover:border-[#3b82f6]/50 transition-colors"
          >
            <p className="text-slate-400 mb-4">I share technical posts and updates on LinkedIn.</p>
            <span className="text-[#3b82f6] font-medium">Read my posts on LinkedIn →</span>
          </motion.a>
        )}
      </div>
    </Section>
  )
}
