export const siteContent = {
  navItems: [
    { label: 'Articles', href: '#articles' },
    { label: 'Classes', href: '#classes' },
    { label: 'Courses', href: '#courses' },
    { label: 'Teachers', href: '#teachers' },
    { label: 'About', href: '#about' },
  ],
  hero: {
    title: 'Practice At Home',
    subtitle: 'With the World\'s Top Yoga Teachers',
    description:
      'Stream hundreds of expertly led yoga & meditation classes on any device. Your free trial awaits. Cancel online anytime.',
    cta: 'Start your free trial',
    secondaryCta: 'Sign In',
    statLabel: 'more than',
    statValue: '200',
    backgroundImage: '/assets/hero_bg.png',
  },
  benefits: [
    {
      title: 'World Class Teacher',
      text: 'Experience the depth of knowledge from experts across all areas of yoga.',
      illustration: '/assets/benefit_1.png',
    },
    {
      title: 'Stay Inspired',
      text: 'Explore hundreds of live & on-demand classes, with new content added daily.',
      illustration: '/assets/benefit_2.png',
    },
    {
      title: 'Everywhere You Are',
      text: 'Take classes at your own pace, on your own time, and on any device.',
      illustration: '/assets/benefit_3.png',
    },
  ],
  onTheGo: {
    eyebrow: 'At Home Or On-The-Go',
    title: 'Always On Your Time',
    description:
      'Customize your membership and grow your practice by choosing from our expansive library of classes, courses, and articles.',
    image: '/assets/on_the_go.png',
    featuredClass: {
      category: 'Hatha yoga',
      level: 'Level 2',
      title: 'Love Your (Warrior) Feet',
      instructor: 'Noah Maze',
      instructorImg: '/assets/teacher_1.png',
      duration: '45 min'
    }
  },
  courses: [
    {
      title: '7 days of Relation',
      price: '$120',
      instructor: 'Noah Maze',
      duration: '45 min',
      image: '/assets/course_1.png',
      instructorImg: '/assets/teacher_1.png'
    },
    {
      title: 'Increase your mobility',
      price: '$150',
      instructor: 'Tom Caser',
      duration: '50 min',
      image: '/assets/course_2.png',
      instructorImg: '/assets/teacher_2.png'
    },
    {
      title: 'Let\'s begin some Yin',
      price: '$120',
      instructor: 'Miranda Bells',
      duration: '45 min',
      image: '/assets/course_1.png', // Reusing
      instructorImg: '/assets/teacher_3.png'
    },
  ],
  footer: {
    columns: [
      {
        title: 'Articles',
        links: ['Yoga', 'Practice', 'Meditation', 'Yoga Therapy', 'Pranayama', 'Lifestyle', 'Poses', 'Tutorial']
      },
      {
        title: 'Classes',
        links: ['Beginner', 'Hatha Yoga', 'Prenatal', 'Restorative', 'Vinyasa']
      },
      {
        title: 'Courses',
        links: ['Featured', 'Asana', 'Ayurveda', 'Conferences']
      },
      {
        title: 'Teachers',
        links: ['Chirtian Sell', 'Rod Stryker', 'Jim Bennitt', 'Bernie Heron', 'Jessica Stickler']
      },
      {
        title: 'About',
        links: ['Need help?', 'Careers', 'Privacy Policy', 'Terms of Service']
      }
    ]
  }
};