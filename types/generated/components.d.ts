import type { Schema, Struct } from '@strapi/strapi'

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos'
  info: {
    description: 'SEO metadata'
    displayName: 'SEO'
    icon: 'search'
  }
  attributes: {
    metaDescription: Schema.Attribute.Text
    metaImage: Schema.Attribute.Media<'images'>
    metaTitle: Schema.Attribute.String
  }
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.seo': SharedSeo
    }
  }
}
