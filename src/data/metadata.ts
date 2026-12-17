import { allProjects, projectStories } from './index'
import { projectCardContent } from './projectCardContent'

export const origin = 'https://angelatxhuang.com'
const image = '/angela-huang-link-preview.png'
const imageAlt = 'Angela Huang beside a navy hand-drawn wing on white'
export const missing = { title: 'Page not found | Angela Huang', description: 'This page could not be found.', image, imageAlt }
export const pages = new Map<string, typeof missing>([
  ['/', {
    title: 'Angela Huang | Portfolio',
    description: 'Angela Huang is a Marketing and Business Technology Management student at UBC with experience in product strategy, digital marketing and community building.',
    image, imageAlt,
  }],
  ['/about', {
    title: 'About Me | Angela Huang',
    description: 'Meet Angela Huang, a Marketing and Business Technology Management student at UBC. Explore her interests, hikes and photo gallery.',
    image, imageAlt,
  }],
  ['/work', {
    title: 'Work | Angela Huang',
    description: 'Explore Angela Huang’s work in product design, marketing and community building, from Banana Art Lab to BluePrint.',
    image, imageAlt,
  }],
])

for (const project of allProjects) {
  const story = projectStories.find(item => item.id === project.id)
  if (!story) throw new Error(`Missing case study for ${project.id}`)
  const card = projectCardContent[project.id]
  pages.set('/work/' + project.id, {
    title: (project.id === 'blueprint' ? story.navTitle : card.name) + ' | Angela Huang',
    description: story.summary,
    image: project.image,
    imageAlt: card.name + ' — ' + card.summary,
  })
}

export function getTabTitle(path: string) {
  if (path === '/') return 'Angela Huang'
  const pageName = path === '/work' ? 'Projects'
    : (pages.get(path) ?? missing).title.replace(/ \| Angela Huang$/, '')
  return `${pageName} · Angela Huang`
}
