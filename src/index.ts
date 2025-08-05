import { homepageSeeder } from './seeder/homepageSeeder'

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: any }) {
    await homepageSeeder({ strapi })
  },
}
