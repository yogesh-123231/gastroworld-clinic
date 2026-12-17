/** @type {import('next').NextConfig} */
module.exports = {
  trailingSlash: true,
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/index.php/dr-manoj-kolhe/', destination: '/dr-manoj-kolhe/', permanent: true },
      { source: '/masonry/', destination: '/case-studies/', permanent: true },
      { source: '/portfolio/', destination: '/case-studies/', permanent: true },
      { source: '/portfolio-categories/clinic/', destination: '/case-studies/', permanent: true },
    ];
  },
};
