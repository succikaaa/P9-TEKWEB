// src/app/blog/page.js
import Link from 'next/link'
import { posts } from '../../data/posts'
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react'

export default function BlogList() {
  return (
    <div className="max-w-6xl mx-auto py-8">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-2 text-blue-600 mb-4">
          <BookOpen size={24} />
          <span className="text-sm font-medium uppercase tracking-wide">Blog</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Semua Artikel
        </h1>
        <p className="text-lg text-gray-600">
          Jelajahi kumpulan artikel seputar pengembangan web dan teknologi
        </p>
      </div>

      {/* Blog Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <article 
            key={post.id}
            className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all duration-300"
          >
            <div className="p-8">
              {/* Meta */}
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  <span>{new Date(post.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <User size={14} />
                  <span>{post.author}</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {post.title}
              </h2>

              {/* Excerpt */}
              <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                {post.content}
              </p>

              {/* Read More */}
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all"
              >
                <span>Read article</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}