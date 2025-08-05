'use strict'

module.exports = async () => {
  const [author] = await strapi.entityService.findMany('api::author.author', {
    limit: 1,
  })

  const [category] = await strapi.entityService.findMany(
    'api::category.category',
    {
      limit: 1,
    }
  )

  if (!author || !category) {
    console.warn(
      '❌ Author or Category not found. Run authorsSeeder and categoriesSeeder first.'
    )
    return
  }

  const articles = [
    {
      title: 'Panduan SEO On Page 2025',
      slug: 'panduan-seo-on-page-2025',
      excerpt: 'Strategi terbaru untuk optimasi SEO On Page tahun ini.',
      content: 'Konten lengkap tentang SEO On Page...',
      publishedAt: new Date(),
      author: author.id,
      categories: [category.id],
    },
    {
      title: 'Cara Meningkatkan CTR Artikel',
      slug: 'cara-meningkatkan-ctr',
      excerpt:
        'Tips meningkatkan click-through rate dengan meta tag yang baik.',
      content: 'Penjelasan detail tentang CTR...',
      publishedAt: new Date(),
      author: author.id,
      categories: [category.id],
    },
  ]

  for (const data of articles) {
    await strapi.entityService.create('api::article.article', {
      data,
    })
  }

  console.log('✅ Seeder: articles inserted')
}
