/** @type {import('next').NextConfig} */
module.exports = {
  // The Web3Forms free plan requires a public browser submission key.
  env: { WEB3FORMS_ACCESS_KEY: process.env.WEB3FORMS_ACCESS_KEY || '' },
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
