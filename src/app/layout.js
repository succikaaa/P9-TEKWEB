// src/app/layout.js
import './globals.css'
import Navbar from './components/Navbar'

export const metadata = {
  title: 'Blog - Web Development & Technology',
  description: 'Articles about web development, modern technologies, and coding best practices',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <Navbar />
        
        <main className="min-h-screen">
          <div className="max-w-7xl mx-auto px-4 py-8">
            {children}
          </div>
        </main>
        
        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">B</span>
                  </div>
                  <span className="text-lg font-semibold">Blog</span>
                </div>
                <p className="text-gray-600 text-sm">
                  Sharing knowledge about web development and technology
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="/" className="text-gray-600 hover:text-blue-600 transition-colors">Home</a></li>
                  <li><a href="/blog" className="text-gray-600 hover:text-blue-600 transition-colors">Blog</a></li>
                  <li><a href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">About</a></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="font-semibold mb-4">Get in Touch</h3>
                <p className="text-gray-600 text-sm">
                  Have questions or suggestions?<br />
                  <a href="mailto:hello@blog.com" className="text-blue-600 hover:underline">
                    hello@blog.com
                  </a>
                </p>
              </div>
            </div>

            <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
              <p>&copy; {new Date().getFullYear()} Blog. Built with Next.js</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}