import { Service, CaseStudy, Job, Testimonial, Post } from './types';

export const mockServices: Service[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    shortDescription: 'Building beautiful, high-performance websites tailored to your business needs.',
    features: ['Responsive Design', 'SEO Optimization', 'Content Management Systems', 'E-commerce Solutions'],
    processSteps: ['Discovery & Planning', 'Design & Prototyping', 'Development & Testing', 'Deployment & Launch'],
    pricingTiers: 'Basic, Pro, Enterprise',
    faqs: [
      { q: 'How long does it take?', a: 'Typically 4-8 weeks.' },
      { q: 'What technologies do you use?', a: 'We specialize in the React ecosystem, including Next.js.' }
    ],
    heroImage: '/placeholders/web-dev.jpg'
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    shortDescription: 'Creating engaging and intuitive mobile applications for iOS and Android platforms.',
    features: ['Native iOS & Android', 'Cross-Platform Development', 'UI/UX Design', 'App Store Submission'],
    processSteps: ['Strategy', 'UI/UX Design', 'Development', 'Testing & QA', 'Launch'],
    pricingTiers: 'Varies by project complexity.',
    faqs: [
      { q: 'Can you build for both iOS and Android?', a: 'Yes, we offer both native and cross-platform development.' },
    ],
    heroImage: '/placeholders/app-dev.jpg'
  },
  {
    slug: 'custom-cms-integrations',
    title: 'Custom CMS & Integrations',
    shortDescription: 'Tailoring content management systems like Sanity and Strapi to your exact workflow.',
    features: ['Headless CMS Setup', 'API Integrations', 'Data Modeling', 'User Training'],
    processSteps: ['Requirement Analysis', 'System Design', 'Implementation', 'Integration & Testing'],
    pricingTiers: 'Starts from $5,000.',
    faqs: [
      { q: 'Which CMS do you recommend?', a: 'We often recommend Sanity for its flexibility and developer experience.' },
    ],
    heroImage: '/placeholders/cms.jpg'
  }
];

export const mockCaseStudies: CaseStudy[] = [
  {
    slug: 'e-commerce-revamp',
    title: 'E-commerce Platform Revamp',
    client: 'FashionForward',
    industry: 'Retail',
    summary: 'Increased conversion rates by 40% through a complete redesign and performance optimization.',
    problem: 'The client\'s old website was slow, outdated, and not mobile-friendly, leading to high bounce rates.',
    solution: 'We rebuilt the platform from the ground up using Next.js for performance and Sanity for flexible content management.',
    results: '40% increase in conversion, 60% faster page loads, 50% increase in mobile traffic.',
    metrics: [{ label: 'Conversion Lift', value: '+40%' }, { label: 'Avg. Load Time', value: '0.8s' }],
    stack: ['Next.js', 'React', 'Sanity', 'Vercel'],
    coverImage: '/placeholders/case-1.jpg',
    gallery: [],
  },
  {
    slug: 'saas-product-launch',
    title: 'SaaS Product Launch',
    client: 'InnovateHub',
    industry: 'Technology',
    summary: 'Successfully launched a new SaaS product, acquiring 10,000 users in the first 3 months.',
    problem: 'InnovateHub needed a marketing website and a scalable web app for their new SaaS offering.',
    solution: 'We developed a marketing site to drive sign-ups and a robust web application with secure user authentication.',
    results: 'Acquired 10,000+ users in 3 months. Featured on Product Hunt.',
    metrics: [{ label: 'Users Acquired', value: '10,000+' }, { label: 'Time to Market', value: '4 months' }],
    stack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    coverImage: '/placeholders/case-2.jpg',
    gallery: [],
  },
    {
    slug: 'booking-app',
    title: 'Mobile Booking App',
    client: 'TravelEasy',
    industry: 'Travel',
    summary: 'Created a user-friendly mobile app that simplified the booking process, increasing repeat customers by 25%.',
    problem: 'The existing booking process was cumbersome and desktop-only.',
    solution: 'We designed and developed native iOS and Android apps with a focus on a seamless user experience.',
    results: '25% increase in repeat customers and a 4.8-star rating on both app stores.',
    metrics: [{ label: 'Repeat Customers', value: '+25%' }, { label: 'App Store Rating', value: '4.8 Stars' }],
    stack: ['Swift', 'Kotlin', 'Firebase'],
    coverImage: '/placeholders/case-3.jpg',
    gallery: [],
  },
];

export const mockJobs: Job[] = [
  {
    slug: 'senior-frontend-developer',
    title: 'Senior Frontend Developer',
    team: 'Engineering',
    type: 'Full-time',
    location: 'Remote',
    description: 'We are looking for a seasoned Frontend Developer to join our team and build beautiful, high-performance user interfaces.',
    requirements: ['5+ years of experience with React', 'Deep knowledge of TypeScript', 'Experience with Next.js'],
    niceToHave: ['Experience with Three.js or WebGL', 'Contributions to open-source projects'],
    salaryRange: '$120,000 - $150,000'
  },
  {
    slug: 'ui-ux-designer',
    title: 'UI/UX Designer',
    team: 'Design',
    type: 'Contract',
    location: 'Remote',
    description: 'We are seeking a creative UI/UX Designer to design intuitive and engaging interfaces for our web and mobile apps.',
    requirements: ['Strong portfolio of design projects', 'Proficiency in Figma or Sketch', 'Understanding of user-centered design principles'],
    niceToHave: ['Experience with motion design', 'Experience working in an agency environment']
  }
];

export const mockPosts: Post[] = [
    {
        slug: 'why-nextjs-is-the-best-choice-for-your-next-project',
        title: 'Why Next.js is the Best Choice for Your Next Project',
        excerpt: 'Next.js has taken the web development world by storm, and for good reason. In this post, we explore the key features that make it our go-to framework for building modern web applications.',
        content: 'Full markdown content here...',
        tags: ['Next.js', 'Web Development', 'React'],
        coverImage: '/placeholders/post-1.jpg',
        authorRef: 'author-1',
        publishedAt: '2024-08-15T10:00:00Z'
    },
    {
        slug: 'the-rise-of-headless-cms',
        title: 'The Rise of Headless CMS: Why We Love Sanity',
        excerpt: 'Traditional content management systems are a thing of the past. Discover how headless CMS platforms like Sanity are revolutionizing the way we manage content and build websites.',
        content: 'Full markdown content here...',
        tags: ['Headless CMS', 'Sanity', 'Content Strategy'],
        coverImage: '/placeholders/post-2.jpg',
        authorRef: 'author-2',
        publishedAt: '2024-08-10T10:00:00Z'
    },
    {
        slug: 'mastering-3d-on-the-web-with-react-three-fiber',
        title: 'Mastering 3D on the Web with React Three Fiber',
        excerpt: 'Bringing 3D graphics to the web used to be a daunting task. With React Three Fiber, it\'s more accessible than ever. Here\'s how we use it to create stunning, interactive experiences.',
        content: 'Full markdown content here...',
        tags: ['3D', 'React Three Fiber', 'Three.js', 'Web Design'],
        coverImage: '/placeholders/post-3.jpg',
        authorRef: 'author-1',
        publishedAt: '2024-08-05T10:00:00Z'
    }
];
