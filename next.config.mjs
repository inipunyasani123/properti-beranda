/** @type {import('next').NextConfig} */
// Gambar statis: kuota Image Optimization Vercel tim habis (Okt 2026), jadi next/image memakai varian WebP
// siap pakai di public/_img/ lewat image-loader.js, bukan /_next/image.
// Setelah menambah atau mengganti foto: node scripts/static-images.mjs . --dirs public/images
const nextConfig = {
  images: {
    loader: 'custom',
    loaderFile: './image-loader.js',
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  // Foto ini sudah diganti, tetapi Google masih mencari berkas lamanya: arahkan ke foto penggantinya.
  async redirects() {
    return [
      { source: '/images/properti/teras-tropis.webp', destination: '/images/properti/teras-rotan.webp', permanent: true },
      { source: '/images/properti/ruang-teras-kayu.webp', destination: '/images/properti/ruang-tamu-antik.webp', permanent: true },
      { source: '/images/properti/rumah-modern.webp', destination: '/images/properti/rumah-bata-genteng.webp', permanent: true },
      { source: '/images/properti/rumah-satu-lantai.webp', destination: '/images/properti/kebun-sayur.webp', permanent: true },
      { source: '/images/properti/rumah-dua-lantai.webp', destination: '/images/properti/cluster-dua-lantai.webp', permanent: true },
      { source: '/images/properti/teras-kolam.webp', destination: '/images/properti/kolam-kelapa.webp', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/_img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] }];
  },
};

export default nextConfig;
