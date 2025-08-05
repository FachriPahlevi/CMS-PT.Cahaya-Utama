'use strict'

module.exports = async () => {
  const categories = [
    { name: 'SEO' },
    { name: 'Digital Marketing' },
    { name: 'Tutorial' },
  ]

  for (const data of categories) {
    await strapi.entityService.create('api::category.category', {
      data,
    })
  }

  console.log('✅ Seeder: categories inserted')
}
