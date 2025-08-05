export const homepageSeeder = async ({ strapi }: { strapi: any }) => {
  const homepageData = {
    heroTitle: 'Selamat Datang di Situs Kami',
    heroSubtitle: 'Temukan berbagai artikel dan informasi menarik.',
    seo: {
      metaTitle: 'Homepage',
      metaDescription: 'Ini adalah homepage website kami',
      metaKeywords: 'homepage, website, informasi',
      slug: 'homepage',
      schemaType: 'webpage',
    },
  }

  const tagData = [
    { name: 'Teknologi' },
    { name: 'Desain' },
    { name: 'Programming' },
  ]

  const authorData = [
    {
      name: 'Fachri Pahlevi',
      bio: 'Penulis artikel teknologi dan desain.',
    },
  ]

  const categoryData = [
    { name: 'Tutorial', slug: 'tutorial' },
    { name: 'Berita', slug: 'berita' },
  ]

  // Seed homepage (single type)
  const existingHomepage = await strapi.entityService.findMany(
    'api::homepage.homepage'
  )
  if (
    existingHomepage &&
    Array.isArray(existingHomepage) &&
    existingHomepage.length > 0
  ) {
    const homepageId = existingHomepage[0].id
    await strapi.entityService.update('api::homepage.homepage', homepageId, {
      data: homepageData,
    })
  } else {
    await strapi.entityService.create('api::homepage.homepage', {
      data: homepageData,
    })
  }

  // Seed tags
  const tagIds: number[] = []
  for (const tag of tagData) {
    let existing = await strapi.db
      .query('api::tag.tag')
      .findOne({ where: { name: tag.name } })
    if (!existing) {
      existing = await strapi.entityService.create('api::tag.tag', {
        data: tag,
      })
    }
    tagIds.push(existing.id)
  }

  // Seed authors
  let author = await strapi.db
    .query('api::author.author')
    .findOne({ where: { name: authorData[0].name } })
  if (!author) {
    author = await strapi.entityService.create('api::author.author', {
      data: authorData[0],
    })
  }

  // Seed categories
  const categoryIds: { [slug: string]: number } = {}
  for (const cat of categoryData) {
    let existing = await strapi.db
      .query('api::category.category')
      .findOne({ where: { slug: cat.slug } })
    if (!existing) {
      existing = await strapi.entityService.create('api::category.category', {
        data: cat,
      })
    }
    categoryIds[cat.slug] = existing.id
  }

  // Ambil admin user pertama (jika ada)
  const adminUser = await strapi.db.query('admin::user').findOne({})

  // Seed 10 Articles
  for (let i = 1; i <= 10; i++) {
    const slug = `artikel-ke-${i}`
    const existing = await strapi.db
      .query('api::article.article')
      .findOne({ where: { slug } })

    if (!existing) {
      const data = {
        title: `Artikel Ke-${i}`,
        slug,
        excerpt: `Ini adalah ringkasan artikel ke-${i}`,
        content: `<p>Konten lengkap dari artikel ke-${i} yang membahas topik penting.</p>`,
        edited_at: new Date().toISOString(),
        deleted_at: false,
        meta_title: `Artikel Ke-${i}`,
        meta_description: `Deskripsi SEO untuk artikel ke-${i}`,
        focus_keyword: `artikel ke-${i}`,
        robots_directive: 'index, follow',
        canonical_url: `https://ptcahayautama.com/articles/${slug}`,
        schema_type: 'Article',
        custom_json_ld: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `Artikel Ke-${i}`,
        },
        category: categoryIds['tutorial'],
        tags: tagIds,
        admin_user: adminUser?.id ?? null,
      }

      await strapi.entityService.create('api::article.article', { data })
    }
  }

  console.log('✅ Seeder selesai dijalankan.')
}
