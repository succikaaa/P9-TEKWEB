// src/app/about/page.jsx
import { Target, Users, Zap, Heart } from 'lucide-react'

export default function AboutPage() {
  const stats = [
    { label: 'Artikel', value: '50+' },
    { label: 'Pembaca', value: '10K+' },
    { label: 'Topik', value: '15+' },
    { label: 'Penulis', value: '5' }
  ]

  const values = [
    {
      icon: Target,
      title: 'Berorientasi Misi',
      description: 'Memberdayakan developer melalui konten berkualitas dan pengetahuan praktis'
    },
    {
      icon: Users,
      title: 'Komunitas Utama',
      description: 'Membangun komunitas pembelajar dan profesional yang saling mendukung'
    },
    {
      icon: Zap,
      title: 'Selalu Relevan',
      description: 'Mengikuti perkembangan tren dan praktik terbaik di dunia teknologi'
    },
    {
      icon: Heart,
      title: 'Konten Berkualitas',
      description: 'Setiap artikel disusun dengan cermat dan melalui proses peninjauan'
    }
  ]

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-20">
      {/* Header */}
      <section className="text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-6">
          <span>Tentang Kami</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Kami berbagi pengetahuan untuk mendukung perkembangan developer
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Platform yang berfokus pada penyediaan artikel berkualitas tinggi seputar pengembangan web,
          teknologi terkini, dan praktik terbaik dalam pemrograman.
        </p>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
            <div className="text-gray-600">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Mission */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Misi Kami</h2>
        <p className="text-blue-100 text-lg max-w-2xl mx-auto leading-relaxed">
          Menjadi sumber referensi yang bermanfaat bagi developer dari berbagai tingkat
          dengan membagikan insight, tutorial, dan pengalaman untuk meningkatkan keterampilan
          serta pengembangan karier.
        </p>
      </section>

      {/* Values */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Nilai yang Kami Junjung
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="bg-gray-50 rounded-2xl p-12">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Dibangun dengan Teknologi Modern
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Next.js 14</h3>
            <p className="text-gray-600">
              Framework React dengan App Router untuk performa optimal
            </p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-4">🎨</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Tailwind CSS</h3>
            <p className="text-gray-600">
              Pendekatan utility-first untuk pengembangan antarmuka yang cepat
            </p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Modern Stack</h3>
            <p className="text-gray-600">
              TypeScript, ESLint, dan praktik terbaik pengembangan
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center bg-white border border-gray-200 rounded-2xl p-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Ingin berkontribusi?
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Kami terbuka bagi penulis dan developer yang ingin berbagi pengetahuan dan pengalaman
        </p>
        <a
          href="mailto:hello@blog.com"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Hubungi Kami
        </a>
      </section>
    </div>
  )
}
