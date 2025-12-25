// src/data/posts.js
export const posts = [
  { 
    id: 1, 
    slug: 'belajar-nextjs', 
    title: 'Belajar Next.js Dasar', 
    content: 'Next.js adalah framework React yang powerful dan mudah digunakan. Dengan fitur file-system based routing, kita bisa membuat aplikasi web modern dengan cepat. Next.js menyediakan server-side rendering, static site generation, dan masih banyak lagi fitur canggih lainnya.',
    author: 'Suci Sulistyowati',
    date: '2024-01-15'
  },
  { 
    id: 2, 
    slug: 'routing-mudah', 
    title: 'Routing Sangat Mudah', 
    content: 'Routing di Next.js sangat intuitif. Cukup buat folder dan file page.jsx, maka otomatis menjadi route baru. Tidak perlu konfigurasi rumit seperti framework lainnya. Ini membuat development menjadi lebih cepat dan efisien.',
    author: 'Neil',
    date: '2024-02-20'
  },
  { 
    id: 3, 
    slug: 'server-components', 
    title: 'Apa itu Server Components?', 
    content: 'React Server Components merender UI di server, mengurangi JavaScript yang dikirim ke client. Ini meningkatkan performa aplikasi secara signifikan. Server Components adalah masa depan React development yang membuat aplikasi lebih cepat dan efisien.',
    author: 'Nova',
    date: '2024-03-10'
  },
];