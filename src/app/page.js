// src/app/page.js
import Link from 'next/link'
import { ArrowRight, Zap, Code, Rocket } from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: Zap,
      title: 'Super Cepat',
      description: 'Performa optimal dengan Server Components'
    },
    {
      icon: Code,
      title: 'Modern Stack',
      description: 'Next.js 14 + Tailwind CSS'
    },
    {
      icon: Rocket,
      title: 'Easy Routing',
      description: 'File-system based routing yang intuitif'
    }
  ]

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="text-center py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
            Welcome 
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight">
            Wawasan Teknologi untuk Pengembangan Web
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Eksplorasi artikel-artikel menarik tentang pengembangan web, teknologi terkini, 
            dan tips coding dari para ahli.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/blog"
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Mulai Membaca</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            
            <Link 
              href="/about"
              className="px-8 py-4 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
            >
              Tentang Kami
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Kenapa ModernBlog?</h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-center text-white mx-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Siap Mulai Membaca?
        </h2>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          Jelajahi koleksi artikel kami dan tingkatkan skill development Anda hari ini!
        </p>
        <Link 
          href="/blog"
          className="inline-block px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors duration-300"
        >
          Lihat Semua Artikel
        </Link>
      </section>
    </div>
  )
}