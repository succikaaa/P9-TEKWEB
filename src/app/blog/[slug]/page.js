// src/app/blog/[slug]/page.js
import { posts } from '../../../data/posts'
import Link from 'next/link'
import { Calendar, User, ArrowLeft, Clock } from 'lucide-react'

export default function BlogDetail({ params }) {
  const { slug } = params
  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <span className="text-3xl">📝</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Article not found</h1>
        <p className="text-gray-600 mb-8">The article you're looking for doesn't exist</p>
        <Link 
          href="/blog"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Back to blog
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      {/* Back Button */}
      <Link 
        href="/blog"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-8 group transition-colors"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Back to blog</span>
      </Link>

      {/* Article */}
      <article className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-8 md:p-12">
          {/* Category/ID Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-6">
            <span>Article #{post.id}</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Author & Date */}
          <div className="flex flex-wrap items-center gap-6 pb-8 mb-8 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {post.author.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2 text-gray-900 font-semibold">
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Calendar size={14} />
                  <span>{new Date(post.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Clock size={14} />
              <span>5 min read</span>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <div className="text-gray-700 leading-relaxed space-y-6">
              {post.content.split('. ').map((sentence, index) => (
                <p key={index} className="text-lg">
                  {sentence}{sentence.endsWith('.') ? '' : '.'}
                </p>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer">
                Next.js
              </span>
              <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer">
                React
              </span>
              <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer">
                Web Development
              </span>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">More articles</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {posts
            .filter(p => p.id !== post.id)
            .slice(0, 2)
            .map((relatedPost) => (
              <Link
                key={relatedPost.id}
                href={`/blog/${relatedPost.slug}`}
                className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-blue-200 transition-all group"
              >
                <p className="text-sm text-gray-500 mb-2">Next read</p>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {relatedPost.title}
                </h3>
                <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                  {relatedPost.content}
                </p>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}