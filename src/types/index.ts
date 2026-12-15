export type LinkItem = {
  label: string
  url: string
}

export type FeaturedProject = {
  id: string
  title: string
  description: string
  image: string
  category: 'Leadership' | 'Product' | 'Marketing' | 'Work'
}

export type ExperienceItem = {
  role: string
  dates: string
  detail: string
  link?: string
  company?: string
  logo?: string
}

export type GalleryItem = {
  title: string
  image: string
  link?: string
}

export type AboutGalleryItem = {
  name: string
  image: string
  caption: string
}

export type ProjectStory = {
  id: string
  title: string
  navTitle: string
  headline: string
  hero: string
  meta: {
    role: string
    tools: string
    links: LinkItem[]
    year: string
  }
  summary: string
  summaryLink?: LinkItem
  sections: {
    title: string
    text?: string
    bullets?: string[]
    closing?: string
    quote?: string
    inlineVisual?: { src: string; alt: string }
    inlineCaption?: string
    link?: LinkItem
  }[]
  gallery?: { src: string; alt: string }[]
  closing?: string
}
