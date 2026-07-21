import {
  AcademicCapIcon,
  ArrowDownTrayIcon,
  BuildingOffice2Icon,
  MapIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

import GithubIcon from '../components/Icon/GithubIcon';
import InstagramIcon from '../components/Icon/InstagramIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import StackOverflowIcon from '../components/Icon/StackOverflowIcon';
import TwitterIcon from '../components/Icon/TwitterIcon';
import heroImage from '../images/header-background.webp';
import porfolioImage1 from '../images/portfolio/portfolio-1.jpg';
import porfolioImage2 from '../images/portfolio/portfolio-2.jpg';
import porfolioImage3 from '../images/portfolio/portfolio-3.jpg';
import porfolioImage4 from '../images/portfolio/portfolio-4.jpg';
import porfolioImage5 from '../images/portfolio/portfolio-5.jpg';
import porfolioImage6 from '../images/portfolio/portfolio-6.jpg';
import porfolioImage7 from '../images/portfolio/portfolio-7.jpg';
import porfolioImage8 from '../images/portfolio/portfolio-8.jpg';
import porfolioImage9 from '../images/portfolio/portfolio-9.jpg';
import porfolioImage10 from '../images/portfolio/portfolio-10.jpg';
import porfolioImage11 from '../images/portfolio/portfolio-11.jpg';
import profilepic from '../images/portfolio/profile.jpg';
import testimonialImage from '../images/testimonial.webp';
import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,  
  SkillGroup,
  Social,
  TestimonialSection,
  TimelineItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: ' Fazil | Java Backend Developer',
  description: 'Java Backend Developer Portfolio',
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Resume: 'resume',
  Skills: 'skills',
  Stats: 'stats',
  Testimonials: 'testimonials',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
 name: `Hello, I'm Fazil`,
  description: (
    <>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        I'm a <strong className="text-stone-100">Java Backend Developer</strong> and
        an MCA student from <strong className="text-stone-100">Bhopal, India</strong>.
      </p>

      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        I build secure and scalable backend applications using
        <strong className="text-stone-100">
          {" "}Java, Spring Boot, Hibernate, JPA, REST APIs, MySQL, and PostgreSQL
        </strong>.
        I enjoy solving real-world backend problems and continuously learning new technologies.
      </p>
    </>
  ),
  actions: [
  {
    href: "/resume.pdf",
    text: "Resume",
    primary: true,
    Icon: ArrowDownTrayIcon,
  },
  {
    href: `#${SectionId.Contact}`,
    text: "Contact",
    primary: false,
  },
],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
 description: `I am an MCA student and Java Backend Developer with a strong interest in backend development. I build secure REST APIs using Java, Spring Boot, Hibernate, JPA, MySQL, and PostgreSQL. I enjoy learning new technologies and solving real-world programming problems.`,
  aboutItems: [
  { label: 'Location', text: 'Bhopal, India', Icon: MapIcon },
  { label: 'Education', text: 'Master of Computer Applications', Icon: AcademicCapIcon },
  { label: 'Role', text: 'Java Backend Developer', Icon: BuildingOffice2Icon },
  { label: 'Interests', text: 'Backend Development, Cricket', Icon: SparklesIcon },
],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: 'Backend Development',
    skills: [
      {
        name: 'Java',
        level: 9,
      },
      {
        name: 'Spring Boot',
        level: 8,
      },
      {
        name: 'Hibernate',
        level: 8,
      },
      {
        name: 'JPA',
        level: 8,
      },
      {
        name: 'REST APIs',
        level: 9,
      },
    ],
  },
  {
    name: 'Frontend (Basic)',
    skills: [
      {
        name: 'HTML',
        level: 6,
      },
      {
        name: 'CSS',
        level: 6,
      },
      {
        name: 'JavaScript',
        level: 5,
      },
      {
        name: 'Bootstrap',
        level: 6,
      },
    ],
  },
  {
    name: 'Database',
    skills: [
      {
        name: 'MySQL',
        level: 9,
      },
      {
        name: 'PostgreSQL',
        level: 8,
      },
    ],
  },
  {
    name: 'Tools',
    skills: [
      {
        name: 'Git',
        level: 8,
      },
      {
        name: 'GitHub',
        level: 8,
      },
      {
        name: 'Maven',
        level: 8,
      },
      {
        name: 'Postman',
        level: 9,
      },
      {
        name: 'IntelliJ IDEA',
        level: 9,
      },
    ],
  },
];/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Sports Management System',
    description:
      'A backend application developed using Java, Spring Boot, Hibernate, JPA, MySQL, and JWT Authentication. It manages students, coaches, sports events, and achievements through secure REST APIs.',
    url: '#',
    image: porfolioImage1,
  },
  {
    title: 'HR Management System',
    description:
      'A Java Spring Boot application for managing employees, departments, and HR operations. Developed REST APIs with Hibernate, JPA, and MySQL to perform secure CRUD operations.',
    url: '#',
    image: porfolioImage2,
  },
];

/**
 * Resume section -- TODO: Standardize resume contact format or offer MDX
 */
export const education: TimelineItem[] = [
  {
    date: '2024 - Present',
    location: 'JNCT Professional University, Bhopal',
    title: 'Master of Computer Applications (MCA)',
    content: (
      <p>
        Currently pursuing my MCA with a focus on Java, Spring Boot, REST APIs,
        Hibernate, JPA, MySQL, and Backend Development. I have also completed a
        backend development internship and worked on real-world projects.
      </p>
    ),
  },
  {
    date: '2021 - 2024',
    location: 'Makhanlal Chaturvedi National University, Bhopal',
    title: 'Bachelor of Computer Applications (BCA)',
    content: (
      <p>
        Completed BCA with a strong foundation in Java programming, Object-Oriented
        Programming (OOP), Data Structures, Database Management Systems, and Web
        Development.
      </p>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: 'May 2026 - Present',
    location: 'Orange Antelopes, Bhopal',
    title: 'Backend Developer Intern',
    content: (
      <p>
        Working as a Backend Developer Intern, developing REST APIs using Java,
        Spring Boot, Hibernate, JPA, MySQL, and PostgreSQL. Testing APIs with
        Postman and using Git & GitHub for version control while contributing to
        real-world backend applications.
      </p>
    ),
  },
];

/**
 * Testimonial section
 */
export const testimonial: TestimonialSection = {
  imageSrc: testimonialImage,
  testimonials: [
    {
      name: 'John Doe',
      text: 'Use this as an opportunity to promote what it is like to work with you. High value testimonials include ones from current or past co-workers, managers, or from happy clients.',
      image: 'https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/169.jpg',
    },
    {
      name: 'Jane Doe',
      text: 'Here you should write some nice things that someone has said about you. Encourage them to be specific and include important details (notes about a project you were on together, impressive quality produced, etc).',
      image: 'https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/14.jpg',
    },
    {
      name: 'Someone else',
      text: 'Add several of these, and keep them as fresh as possible, but be sure to focus on quality testimonials with strong highlights of your skills/work ethic.',
      image: 'https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/69.jpg',
    },
  ],
};

/**
 * Contact section
 */

export const contact: ContactSection = {
  headerText: 'Get in Touch',
  description:
    'I am currently looking for Java Backend Developer opportunities. Feel free to contact me for internships, full-time roles, or collaboration on backend projects.',

  items: [
    {
      type: ContactType.Email,
      text: 'fazil97529@gmail.com',
      href: 'mailto:fazil97529@gmail.com',
    },
    {
      type: ContactType.Location,
      text: 'Bhopal, Madhya Pradesh, India',
      href: 'https://maps.google.com/?q=Bhopal,Madhya+Pradesh,India',
    },
    {
      type: ContactType.LinkedIn,
      text: 'Abdul Fazil',
      href: 'https://www.linkedin.com/in/abdul-fazil-3b3b29280/',
    },
    {
      type: ContactType.Github,
      text: 'Fazil-works',
      href: 'https://github.com/Fazil-works',
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [
  {
    label: 'Github',
    Icon: GithubIcon,
    href: 'https://github.com/Fazil-works',
  },
  {
    label: 'LinkedIn',
    Icon: LinkedInIcon,
    href: 'https://www.linkedin.com/in/abdul-fazil-3b3b29280/',
  },
  {
    label: 'Instagram',
    Icon: InstagramIcon,
    href: 'https://www.instagram.com/___f_a_z_i_l___/',
  },
];
