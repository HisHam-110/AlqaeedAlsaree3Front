/** Shapes of the backend's `landing/*` API. */

export interface ApiEnvelope<T> {
  status: 'success' | 'fail'
  data: T
  message: string | null
}

export interface Hero {
  title: string | null
  subtitle: string | null
  image: string | null
  cta_text: string | null
}

export interface AboutItem {
  title: string
  description: string
  icon: string | null
}

export interface About {
  title: string | null
  description: string | null
  image: string | null
  items: AboutItem[]
}

export interface Service {
  id: number
  title: string
  description: string
  icon: string | null
}

export interface Statistic {
  key: string
  title: string
  number: number
  icon: string | null
}

export interface AppLinks {
  app_store: string | null
  google_play: string | null
}

export interface ContactInfo {
  phone: string | null
  email: string | null
  address: string | null
  description: string | null
}

export interface LandingSettings {
  logo: string | null
  logo_dark: string | null
  favicon: string | null
  app_links: AppLinks
  social: {
    facebook: string | null
    instagram: string | null
    x: string | null
    whatsapp: string | null
    tiktok: string | null
    snapchat: string | null
  }
  contact_info: ContactInfo
  seo: {
    title: string | null
    description: string | null
    og_image: string | null
  }
}

export interface LandingHome {
  hero: Hero
  about: About
  services: Service[]
  statistics: Statistic[]
  app_links: AppLinks
  contact_info: ContactInfo
}

export interface StaticPage {
  slug: PageSlug
  title: string
  content: string
  updated_at: string | null
}

export type PageSlug = 'privacy-policy' | 'terms-and-conditions'
