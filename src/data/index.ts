import type { FeaturedProject, ExperienceItem, GalleryItem, AboutGalleryItem, ProjectStory } from '../types'

export const linkedInUrl = 'https://www.linkedin.com/in/angelatxhuang/'

export const featuredProjects: FeaturedProject[] = [
    {
        id: 'banana-art-lab',
        title: 'Art Studio Brand Redesign',
        description: 'Full branding and website redesign for a local café',
        image:
            '/project-bal.png',
        category: 'Marketing',
    },
    {
        id: 'safespace',
        title: 'safespace',
        description: 'Designing a wellness app that uses NFC technology',
        image:
            '/project-safespace.webp',
        category: 'Product',
    },
    {
        id: 'blueprint',
        title: 'BluePrint Conference',
        description: "Leading Vancouver's largest collegiate tech conference",
        image:
            '/project-blueprint.webp',
        category: 'Marketing',
    },
]

export const experiences: ExperienceItem[] = [
    {
        role: 'Campus Lead @ Lovable',
        dates: 'Sep 2026 – May 2027',
        detail: '🌐 Product localization',
        link: 'https://community.lovable.app/',
        logo: '/experience-lovable.webp',
    },
    {
        role: 'Technical Project Manager Intern @ SAP',
        dates: 'May 2026 – Aug 2026',
        detail: '🌐 Product localization',
        link: 'https://translation.sap.com/index.html',
        logo: '/experience-sap.webp',
    },
    {
        role: 'Marketing Transformation Intern @ Hootsuite',
        dates: 'Jan 2026 – Apr 2026',
        detail: '🚀 Enterprise acceleration',
        link: 'https://www.hootsuite.com/',
        logo: '/experience-hootsuite.png',
    },
    {
        role: 'Social Media Marketer @ Wun2Free Entertainment',
        dates: 'Mar 2023 – Dec 2025',
        detail: '📲 Social media growth',
        link: 'https://www.tiktok.com/@playsidegg',
        logo: '/experience-wun2free.webp',
    },
]

export const allProjects: FeaturedProject[] = [
    featuredProjects[0],
    featuredProjects[1],
    {
        id: 'bakd-cookies-consulting',
        title: "BAK'D Cookies Consulting",
        description: 'Building a cohesive bakery experience for 16k+ followers',
        image:
            '/project-bakd.png',
        category: 'Marketing',
    },
    featuredProjects[2],
    {
        id: 'hootsuite',
        title: 'Hootsuite Web Launch',
        description: 'Analyzing positioning across enterprise web pages',
        image:
            '/project-hootsuite.png',
        category: 'Work',
    },
    {
        id: 'encore',
        title: 'Encore',
        description: 'Developing an app to help concert-goers find friends',
        image:
            '/project-encore.png',
        category: 'Product',
    },
    {
        id: 'marketing-association-membership-portal',
        title: 'Marketing Association Membership Portal',
        description: 'A digital hub for 500+ active members to access events',
        image:
            '/project-maportal.png',
        category: 'Product',
    },
    {
        id: 'doomagotchi',
        title: 'Doomagotchi',
        description: 'A counterintuitive browser extension pet',
        image: '/project-doomagotchi.png',
        category: 'Product',
    },
]

export const community: ExperienceItem[] = [
  {
    role: 'Marketing Coordinator | Previously Sponsorships @ Unlimited Dance Club',
    dates: '2025 - Present',
    detail: '',
  },
  {
    role: 'Product Manager | Previously Studios Consultant @ UBC Marketing Association',
    link: '/work/marketing-association-membership-portal',
    dates: '2025 - Present',
    detail: '',
  },
    {
    role: 'Marketing Director | Previously Conference Director, FYR @ UBC BizTech',
    link: '/work/blueprint',
    dates: '2024 - Present',
    detail: '',
  }
]

export const funGallery: GalleryItem[] = [
    {
        title: 'blueprint tech conference',
        image: '/carousel-blueprint.webp',
        link: '/work/blueprint',
    },
    {
        title: 'last day in the nest :(',
        image: '/carousel-hootsuite.webp',
    },
    {
        title: 'SAP developer conference',
        image: '/carousel-dcom.webp',
    },
    {
        title: 'dance battle!',
        image: '/carousel-udcbattle.webp',
        link: 'https://www.instagram.com/unlimiteddanceclub/',
    },
    {
        title: 'gateways marketing conference',
        image: '/carousel-gateways.webp',
        link: 'https://www.ubcma.ca/',
    },

]

export const hikes: AboutGalleryItem[] = [
    { name: 'st. mark’s summit', image: '/prints/st-marks-summit.webp', caption: 'the prettiest sunset hike!' },
    { name: 'mount strachan', image: '/prints/strachan.webp', caption: 'mysterious max' },
    { name: 'pump peak', image: '/prints/pump-peak.webp', caption: 'super pumped :D' },
    { name: 'sea to summit', image: '/prints/stawamus.webp', caption: 'longest trail ever' },
    { name: 'norvan falls', image: '/prints/norvan-falls.webp', caption: 'this is one of my favs' },
    { name: 'eagle bluff', image: '/prints/eagle-bluff.webp', caption: 'perfect cool-down spot' },
]

export const projectStories: ProjectStory[] = [
    {
        id: 'blueprint',
        title: 'Club Event',
        navTitle: 'BluePrint Conference',
        headline: "BluePrint – Vancouver's Largest Collegiate Tech Conference",
        hero:
            '/project-blueprint.webp',
        meta: {
            role: 'Project Manager',
            tools: 'Notion, Excel, Figma',
            links: [
                {
                    label: 'Event Website',
                    url: 'https://www.blueprint.ubcbiztech.com/',
                },
                {
                    label: 'Global News Interview',
                    url: 'https://globalnews.ca/video/11648924/ubc-biztechs-2026-blueprint-conference',
                },
            ],
            year: '2026',
        },
        summary:
            "I led BluePrint, Vancouver’s largest collegiate tech conference, for my club with 900+ members. Our mission was to help students find their place in the industry through workshops, networking, and mentor chats. Won Top Conference from the UBC Sauder School of Business!",
        summaryLink: { label: 'my club', url: 'https://www.ubcbiztech.com/about' },
        sections: [
            {
                title: 'what I did!',
                text: 'My role sat at the intersection of creative strategy, execution, and people. Some of my responsibilities included:',
                bullets: [
                    'Designing practical career workshops for students with Microsoft, TELUS, and Asana',
                    'Coordinating across marketing, engineering, design, and sponsorship teams to align priorities over 8 months',
                    'Communicating day-of roles so everyone knew where to be 🏃‍♀️',
                ],
                closing: 'I also introduced BizTech’s first Career Night, hosting a panel and workshop for 70+ first- and second-year students.',
                link: { label: 'Career Night', url: 'https://www.instagram.com/p/DTI6YLPEtSm/?img_index=1' },
            },
            {
                title: 'Internal day-of schedules that I made for all of our execs',
                inlineVisual: {
                    src: '/blueprint-compendium.webp',
                    alt: 'Blueprint compendium schedules',
                },
                inlineCaption: 'Internal day-of schedules that I made for all of our execs',
            },
            {
                title: 'learning about leadership',
                text: "I thought the hardest part would be logistics, but it turned out to be responsibility. When things go wrong, people look to you. When things go right, you make space for the team to be proud of what they’ve built. I learned that being a leader is less about having all the answers and more about creating enough clarity that others can do their best work, even when everything feels urgent.",
            },
            {
                title: 'MCing at the opening ceremony',
                inlineVisual: {
                    src: '/blueprint-mc.webp',
                    alt: 'MCing at Blueprint',
                },
                inlineCaption: 'MCing at the opening ceremony',
            },
            {
                title: 'accessibility, inclusion, and impact',
                text: "Representation played a heavy influence throughout my planning. I'm proud of:",
                bullets: [
                    'Intentionally sending female-identifying reps to the news, amplifying underrepresented voices',
                    'Marketing the event to students of all backgrounds and skill levels, with the only requirement being an interest in business or technology',
                    'Creating space for each attendee to make lasting connections, as company booths help them learn about the company, but small-group chats make real connections',
                ],
            },
            {
                title: 'looking back',
                text: 'I’m incredibly grateful for the commitment that BizTech brought to the table each day. What makes our club special isn’t just the scale of what we do, but rather the intention behind it. That shared ambition is what drew me in, and it’s what made leading BluePrint both incredibly rewarding and incredibly hard.',
            },
        ],
        gallery: [
            {
                src: '/blueprint-slide.webp',
                alt: 'Our engineering team\'s tech',
            },
        ],
        closing: '',
    },
    {
        id: 'safespace',
        title: 'UXathon - 1st Place, Best Pitch',
        navTitle: 'safespace',
        headline: 'safespace – a habit app that integrates into the physical space',
        hero:
            '/Safespace-cover.webp',
        meta: {
            role: 'Product Manager, Designer',
            tools: 'Figma, Google Slides, NFCs',
            links: [
                {
                    label: 'Prototype',
                    url: 'https://www.figma.com/proto/aCJg2mqV3BmTS1veJaiiNl/SafeSpace-UXHub?page-id=124%3A6328&node-id=124-6375&viewport=-1206%2C-271%2C0.29&t=yvS7S6NuAP8mLcxm-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=124%3A6329&show-proto-sidebar=1',
                },
                {
                    label: 'Devpost',
                    url: 'https://devpost.com/software/safe-space-your-wellness-companion',
                },
            ],
            year: '2026',
        },
        summary:
            'Students track workouts and study time, but almost no one tracks recovery. My team and I designed safespace, a journaling app where students can set aside time to rest and care for a virtual pet along the way.',
        sections: [
            {
                title: 'The given prompt',
                quote:
                    'In a world that rewards being “always on,” how might we design an experience that helps people set and keep boundaries to make recovery time feel socially safe, rewarding, and easy to sustain?',
            },
            {
                title: 'what I did!',
                text: 'As the product manager and a designer on our team of four, I helped narrow our focus to university students.',
            },
            {
                title: 'a tap on your notebook',
                text: 'A core feature is our NFC journal sticker. When you tap your phone on the sticker, safespace opens to a guided journal page with prompts and a focus timer. Once you finish, the time counts toward your monthly goal.',
                inlineVisual: {
                    src: '/Safespace-screens.webp',
                    alt: 'Rest and journaling timers beside their dashboards, showing the cat and daily streak',
                },
            },
            {
                title: 'what I learned',
                bullets: [
                    'Focusing on a narrow segment clarified the core problem',
                    'For an MVP, quality of features > quantity',
                    'Conducting early user research grounded our assumptions and validated the problem',
                ],
            },
        ],
        gallery: [
            {
                src: '/Safespace-slide.webp',
                alt: 'Our research slide comparing passive screen time with intentional rest',
            },
            {
                src: '/Safespace-slidestyle.webp',
                alt: 'safespace style guide with black cat illustrations, pastel colours and rounded lettering',
            },
        ],
    },
    {
        id: 'encore',
        title: 'Encore',
        navTitle: 'Encore',
        headline: 'Encore – Your Concert Companion App',
        hero:
            '/encore-cover.webp',
        meta: {
            role: 'PM, UI/UX Designer',
            tools: 'TypeScript, CSS, Figma, Firebase, Ticketmaster API',
            links: [
                {
                    label: 'Devpost',
                    url: 'https://devpost.com/software/encore-vzilag',
                },
            ],
            year: '2025',
        },
        summary:
            'Live music is one of the fastest-growing spending categories among students, but while concerts are inherently social, the digital experience around them is not. My team and I built Encore to help you see which friends are going to the same show and find each other once you’re there.',
        sections: [
            {
                title: 'why did we build this?',
                text: 'I’ve been to so many concerts and didn’t realize that my friends were also there until after. Encore is our answer to two common pain points music-lovers face:',
                bullets: [
                    'Not knowing who in your network is going to the same show',
                    'Being unable to find each other once you’ve arrived at the crowded venue.',
                ],
            },
            {
                title: 'our solution',
                text: 'Ticketing platforms currently optimize for sales, while social platforms optimize for post-event updates.',
                closing: 'Our app bridges this social connection gap by allowing users to:',
                inlineVisual: {
                    src: '/Encore-screens.webp',
                    alt: 'Encore’s local show feed, My Shows tab and optional seat details',
                },
            },

            {
                title: 'what I learned from my first time at SFU ◡̈',
                bullets: [
                    'Forestry is an important major',
                    'The power of networking = free poke bowls',
                    'Redbull gives you wings',
                ],
            },
        ],
        gallery: [
            {
                src: '/Encore-flow.webp',
                alt: 'Encore user flow from discovering concerts to saving a show and sharing seat details',
            },
            {
                src: '/Encore-win.webp',
                alt: 'The Encore team on stage at StormHacks',
            },
        ],
    },
    {
        id: 'banana-art-lab',
        title: 'FLUI Design Competition - Best Visual Design',
        navTitle: 'Art Studio Brand Redesign',
        headline: 'Banana Art Lab – Website Brand and UX Redesign',
        hero:
            '/artstudio-cover.webp',
        meta: {
            role: 'UI/UX Designer, Researcher',
            tools: 'Figma',
            links: [
                {
                    label: 'Slide Deck',
                    url: 'https://www.figma.com/deck/iqoHbuOJ1O5ApfDLUp9SuP/FLUI-PPT?node-id=1-2&t=SOzqfqaPbv168vFA-1',
                },
                {
                    label: 'Prototype',
                    url: 'https://www.figma.com/proto/eB8OacJactPKIiabV4I4xw/FLUI-Figma-File?node-id=128-7611&t=7JX3hA9zYiBpWjh8-1&scaling=scale-down&content-scaling=fixed&page-id=116%3A1902&starting-point-node-id=128%3A7611',
                },
            ],
            year: '2025',
        },
        summary:
            'Banana Art Lab is an art studio in Vancouver serving 4,000 customers. In 72 hours, my team and I redesigned its website and branding to make booking DIY workshops easier.',
        sections: [
            {
                title: 'what I did!',
                text: 'I led client discovery and competitive research to identify gaps in Banana Art Lab’s positioning. From there, I worked on the rebrand and redesigned the end-to-end booking flow with my team.',
            },
            {
                title: 'a new look for Banana Art Lab',
                text: 'We approached this as both a UX and positioning problem. 70% of the studio’s customers were 20 to 35 years old and 25% were kids. How could we make the studio feel playful without making it look like it was just for kids?\n\nWe refined our go-to-market strategy around showing people what they could create. We paired a playful cat logo with warm colours and carried that same personality through the copy, from the homepage and About page to the gallery and booking flow.',
            },
            {
                title: 'making it easier to book a party',
                text: 'We shortened the party information and introduced two clear CTAs, “Book a Party” and “See Past Projects,” to accommodate customers at different stages of their decision.',
                inlineCaption: 'Our redesigned homepage on the left and the original group package page on the right',
            },
            {
                title: 'impact',
                text: 'We placed first out of 40 teams at FLUI. For Banana Art Lab, the goal was to turn more first-time visitors into customers. In our prototype, someone planning a party could go straight from the homepage to past projects or start a booking.',
            },
        ],
        gallery: [
            {
                src: '/artstudio-research.webp',
                alt: 'FigJam notes from our client meeting',
            },
            {
                src: '/artstudio-slide.webp',
                alt: 'Redesigned party booking section on the left and the original group package page on the right',
            },
        ],
    },
    {
        id: 'bakd-cookies-consulting',
        title: "BAK'D Cookies Consulting",
        navTitle: "BAK'D Cookies Consulting",
        headline: "BAK'D Cookies Consulting",
        hero:
            '/bakd-cover.webp',
        meta: {
            role: 'Consultant, Product Designer',
            tools: 'Campaign strategy, Wireframing, Brand storytelling',
            links: [
                {
                    label: 'Slide Deck',
                    url: 'https://canva.link/zwxuy7257ejchx3',
                },
            ],
            year: '2026',
        },
        summary:
            'Alongside UBC’s premier marketing consulting team, we transformed BAK’D’s brand through a refreshed website design and social media strategy to better promote their iconic, ooey gooey cookies!',
        summaryLink: {
            label: 'UBC’s premier marketing consulting team',
            url: 'https://www.ubcma.ca/studios',
        },
        sections: [
            {
                title: 'what I did!',
                text: 'BAK’D went viral, but sales had plateaued. How could we keep people coming back after their first bite? I developed customer personas and helped shape how we’d talk about BAK’D on the new website.',
            },
            {
                title: 'what goes with a cookie?',
                inlineVisual: {
                    src: '/bakd-drinks.png',
                    alt: 'BAK’D hot chocolate concepts in white matcha, white chocolate raspberry and spicy honey butter, each topped with a smiling cookie.',
                },
                inlineCaption: 'Our drink concepts for the Hot Chocolate Festival',
                text: 'Customers typically bought just 1–2 items and spent $24.50 on average. In our website wireframes, we proposed a “Pair it with” feature on the product and cart pages so customers could pick a drink to go with their cookies.',
            },
        ],
    },
    {
        id: 'marketing-association-membership-portal',
        title: 'Marketing Association Membership Portal',
        navTitle: 'Marketing Association Membership Portal',
        headline: 'Marketing Association Membership Portal',
        hero:
            '/maportal-cover.webp',
        meta: {
            role: 'Product Manager',
            tools: 'Figma',
            links: [
                {
                    label: 'Member Portal',
                    url: 'https://app.ubcma.ca/home',
                },
                {
                    label: 'Mentorship Hub',
                    url: 'https://network.ubcma.ca/directory',
                },
            ],
            year: '2026',
        },
        summary:
            'Our team set out to streamline ticketing, job searching, and community engagement with technology. Our innovations led us to win Club of the Year 2026 from the Sauder School of Business!',
        sections: [],
    },
    {
        id: 'hootsuite',
        title: 'Hootsuite Web Launch',
        navTitle: 'Hootsuite',
        headline: 'Hootsuite Web Launch',
        hero:
            '/hootsuite-cover.webp',
        meta: {
            role: 'Marketing Transformation Intern',
            tools: 'PowerPoint, Miro, 6sense',
            links: [
                {
                    label: 'Enterprise Page',
                    url: 'https://www.hootsuite.com/plans/enterprise',
                },
            ],
            year: 'Jan 2026 - Apr 2026',
        },
        summary:
            'I worked across marketing strategy and campaign operations to strengthen Hootsuite’s product messaging and convert enterprise customers. Contact me for more details.',
        sections: [],
    },
    {
        id: 'doomagotchi',
        title: 'Doomagotchi',
        navTitle: 'Doomagotchi',
        headline: 'Doomagotchi – A SillyHacks browser pet',
        hero: '/doomagotchi-functionality.webp',
        meta: {
            role: 'Product Manager',
            tools: 'React, TailwindCSS, Figma',
            links: [
                {
                    label: 'Devpost',
                    url: 'https://devpost.com/software/doomagatchi',
                },
                {
                    label: 'Slide Deck',
                    url: 'https://canva.link/jw2y38pbievoiv0',
                },
            ],
            year: '2026',
        },
        summary: 'Instead of fighting against doomscrolling short-form content, we’re embracing it. Doomagotchi is a Tamagotchi-style Chrome extension that reacts to your browsing behavior in real time.',
        sections: [
            {
                title: 'overview',
                quote: 'Small habits, when repeated consistently, lead to remarkable results.',
                text: 'Your pet gains health when you visit doomscrolling sites like TikTok, Discord, or X, and loses health when you open productive tools like Google Docs or Canvas. This is how we’re tackling the ever-growing problem of low attention spans.',
                bullets: [
                    '+10 HP for opening a doomscrolling site',
                    '−5 HP for opening a productive site',
                    '−1 HP every 5 seconds',
                    'At 0 HP... :(',
                ],
            },
        ],
        gallery: [
            {
                src: '/doomagotchi-slide.webp',
                alt: 'System diagram showing how the Chrome extension, Node.js server and React dashboard share updates',
            },
        ],
        closing: '',
    },
]

export const navItems = [
    { to: '/work', label: 'work' },
    { to: '/about', label: 'about me' },
]
