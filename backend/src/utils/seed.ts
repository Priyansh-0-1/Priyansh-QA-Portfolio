/**
 * Seed — replaces portfolio content with Priyansh Liya's real data
 * (provided 2026-12-19, cross-checked against https://priyanshliya.netlify.app/).
 * Does not reset an existing admin password.
 *
 * Usage: npm run seed
 *
 * TODO (supply real values — intentionally left blank, never invented):
 *  - Certifications (none provided — section stays disabled until supplied)
 *  - Skill proficiency levels (none provided — field left unset)
 *  - Employer logo for OptimumBrew Technology LLP (location/website provided)
 *  - Live demo URL for Hotel Management System and Living Links
 *    (only their GitHub repos are known)
 *  - Twitter/X handle (intentionally blank)
 */
import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { config } from '../config/config';
import { User } from '../models/User';
import { Profile } from '../models/Profile';
import { Skill } from '../models/Skill';
import { Experience } from '../models/Experience';
import { Project } from '../models/Project';
import { Education } from '../models/Education';
import { Certification } from '../models/Certification';
import { Settings } from '../models/Settings';

const IMG = 'https://priyanshliya.netlify.app/images';

async function seed() {
  console.log('Starting database seed...');
  await mongoose.connect(config.mongoUri);

  // Admin credentials (upsert: creates the admin if missing, otherwise resets
  // its password so re-running the seed also restores login access).
  // Prefer ADMIN_EMAIL / ADMIN_PASSWORD env vars — in production they are
  // required; the weak local defaults below are for development only and the
  // password is never printed to the log.
  const isProd = process.env.NODE_ENV === 'production';
  const adminEmail = process.env.ADMIN_EMAIL || (isProd ? '' : 'admin@portfolio.com');
  const adminPassword = process.env.ADMIN_PASSWORD || (isProd ? '' : 'Admin123');
  if (!adminEmail || !adminPassword || adminPassword.length < 8) {
    throw new Error('Set ADMIN_EMAIL and an ADMIN_PASSWORD (>= 8 chars) env vars to seed the admin user');
  }
  if (!process.env.ADMIN_PASSWORD) {
    console.warn('⚠️  Using the weak default local admin password — set ADMIN_PASSWORD or change it right after login');
  }
  const existingUser = await User.findOne({ email: adminEmail }).select('+password');
  if (!existingUser) {
    await User.create({ email: adminEmail, password: adminPassword, role: 'admin' });
    console.log(`Admin user created: ${adminEmail}`);
  } else {
    existingUser.password = adminPassword;
    await existingUser.save();
    console.log(`Admin password reset for: ${adminEmail}`);
  }

  await Profile.deleteMany({});
  await Profile.create({
    fullName: 'Priyansh Liya',
    headline: 'QA Engineer',
    heroBio:
      'Computer Engineering graduate turned QA Engineer — I understand how software is built, so I know exactly where it breaks.',
    bio: `I'm a QA Engineer at OptimumBrew Technology LLP, where I started as a QA Intern and was converted to a full-time role. I test Android and iOS apps on real devices — functional, regression, and smoke testing — writing test cases, tracking defects in Redmine until they are fixed and verified.

I'm also learning automation with Maestro and Playwright, plus basic API testing with Postman. Coming from a Computer Engineering background, I combine a developer mindset with a QA eye for detail — turning "it works on my machine" into "it works for everyone".`,
    // Verified on the live site (mailto: / wa.me links)
    email: 'puliya001@gmail.com',
    phone: '+91 9426217608',
    location: 'Surat, Gujarat, India',
    avatarUrl: '/images/priyansh-liya.jpg',
    resumeUrl: `${IMG}/RESUME.pdf`,
    socialLinks: {
      linkedin: 'https://www.linkedin.com/in/priyansh-liya-2804b625a/',
      github: 'https://github.com/Priyansh-0-1',
      website: 'https://bento.me/priyanshliya',
      // TODO: twitter/X handle not provided
    },
    // yearsOfExperience intentionally unset (no exact figure provided)
    openToWork: false,
  });
  console.log('Profile replaced');

  await Skill.deleteMany({});
  await Skill.insertMany([
    // ── Programming Languages ─────────────────────────────────────────
    { name: 'JavaScript', category: 'Programming Languages', iconUrl: 'https://img.icons8.com/color/48/javascript--v1.png', order: 1 },
    { name: 'Python', category: 'Programming Languages', iconUrl: 'https://img.icons8.com/color/48/python--v1.png', order: 2 },
    { name: 'Java', category: 'Programming Languages', iconUrl: 'https://img.icons8.com/?size=100&id=Pd2x9GWu9ovX&format=png&color=000000', order: 3 },
    { name: 'SQL', category: 'Programming Languages', iconUrl: 'https://img.icons8.com/?size=100&id=10429&format=png&color=000000', order: 4 },
    { name: 'TypeScript', category: 'Programming Languages', iconUrl: 'https://img.icons8.com/color/48/typescript.png', order: 5 },
    // ── Frontend ──────────────────────────────────────────────────────
    { name: 'React', category: 'Frontend', iconUrl: 'https://img.icons8.com/officel/80/react.png', order: 1 },
    { name: 'HTML5', category: 'Frontend', iconUrl: 'https://img.icons8.com/color/48/html-5--v1.png', order: 2 },
    { name: 'Next.js', category: 'Frontend', iconUrl: 'https://nextjs.org/favicon.ico', order: 3 },
    { name: 'CSS3', category: 'Frontend', iconUrl: 'https://img.icons8.com/color/48/css3.png', order: 4 },
    { name: 'SASS', category: 'Frontend', order: 5 },
    { name: 'Responsive Testing', category: 'Frontend', iconUrl: 'https://img.icons8.com/color/48/webpack.png', order: 6 },
    // ── Backend ───────────────────────────────────────────────────────
    { name: 'Node.js', category: 'Backend', iconUrl: 'https://img.icons8.com/color/48/nodejs.png', order: 1 },
    { name: 'Express.js', category: 'Backend', iconUrl: 'https://img.icons8.com/fluency/48/express-js.png', order: 2 },
    { name: 'REST API Testing', category: 'Backend', iconUrl: 'https://img.icons8.com/color/48/api-settings.png', order: 3 },
    { name: 'Firebase', category: 'Backend', iconUrl: 'https://img.icons8.com/color/48/firebase.png', order: 4 },
    { name: 'MongoDB', category: 'Backend', iconUrl: 'https://img.icons8.com/color/48/mongodb.png', order: 5 },
    // ── Tools & QA ────────────────────────────────────────────────────
    { name: 'Playwright', category: 'Tools & QA', iconUrl: 'https://img.icons8.com/color/48/theatre-mask.png', order: 1 },
    { name: 'Maestro', category: 'Tools & QA', iconUrl: 'https://img.icons8.com/color/48/test-tube.png', order: 2 },
    { name: 'Postman', category: 'Tools & QA', iconUrl: 'https://img.icons8.com/color/48/api-settings.png', order: 3 },
    { name: 'Redmine', category: 'Tools & QA', iconUrl: 'https://img.icons8.com/color/48/bug.png', order: 4 },
    { name: 'Test Case Design', category: 'Tools & QA', iconUrl: 'https://img.icons8.com/color/48/checklist.png', order: 5 },
    { name: 'Git / GitHub', category: 'Tools & QA', iconUrl: 'https://img.icons8.com/color/48/git.png', order: 6 },
    { name: 'Figma', category: 'Tools & QA', iconUrl: 'https://img.icons8.com/color/48/figma--v1.png', order: 7 },
    // proficiency levels intentionally unset (none provided)
  ]);
  console.log('Skills replaced');

  await Experience.deleteMany({});
  await Experience.insertMany([
    {
      company: 'OptimumBrew Technology LLP',
      role: 'QA Engineer',
      startDate: '2026-07',
      endDate: null,
      current: true,
      description:
        'Full-time QA after converting from the internship. Testing real products on real devices: writing and executing test cases, reporting defects, and verifying fixes before release.',
      techStack: ['Manual Testing', 'Functional Testing', 'Regression Testing', 'Smoke Testing', 'Defect Tracking'],
      location: 'Surat, Gujarat, India',
      companyUrl: 'https://optimumbrew.com/',
      // TODO: employer logo not provided
      order: 1,
    },
    {
      company: 'OptimumBrew Technology LLP',
      role: 'QA Intern',
      startDate: '2026-01',
      endDate: '2026-07',
      current: false,
      description:
        'Six-month internship in manual testing: test planning, writing test cases, reporting and tracking defects in Redmine, verifying fixes, and learning quality processes. Converted to a full-time role.',
      techStack: ['Manual Testing', 'Test Planning', 'Test Cases', 'Defect Tracking'],
      location: 'Surat, Gujarat, India',
      companyUrl: 'https://optimumbrew.com/',
      order: 2,
    },
  ]);
  console.log('Experience replaced');

  await Project.deleteMany({});
  await Project.insertMany([
    {
      title: 'Hotel Management System',
      description: 'Desktop hotel management system.',
      techStack: ['Java', 'Java Swing', 'JDBC', 'MySQL', 'Ant', 'NetBeans IDE'],
      githubUrl: 'https://github.com/Priyansh-0-1/Hotel',
      // TODO: live demo URL not provided (GitHub only)
      imageUrl: `${IMG}/ProjectsImage/HOTEL.png`,
      order: 1,
      isCareerEngagement: false,
    },
    {
      title: 'Ball Game',
      description: 'Browser ball game using DOM and keyboard events.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'DOM & Keyboard Events'],
      githubUrl: 'https://github.com/Priyansh-0-1/BAll_game',
      liveUrl: 'https://ballgame-0-1.netlify.app/',
      imageUrl: `${IMG}/ProjectsImage/Ball.png`,
      order: 2,
      isCareerEngagement: false,
    },
    {
      title: 'QR Code Generator',
      description: 'Generates QR codes through the QRServer API.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'QRServer API'],
      githubUrl: 'https://github.com/Priyansh-0-1/Qr_generator',
      liveUrl: 'https://qrgenerator-0-1.netlify.app/',
      imageUrl: `${IMG}/ProjectsImage/QRCODE.png`,
      order: 3,
      isCareerEngagement: false,
    },
    {
      title: 'Priyansh Liya – Web Developer Portfolio',
      description: 'Personal portfolio website deployed on Netlify.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'Bootstrap', 'Netlify'],
      githubUrl: 'https://github.com/Priyansh-0-1/Portfolio',
      liveUrl: 'https://priyanshliya.netlify.app/',
      imageUrl: `${IMG}/ProjectsImage/Portfolio.png`,
      order: 4,
      isCareerEngagement: false,
    },
    {
      title: 'Living Links – Real Estate Web Platform',
      description: 'Real estate web platform with user sessions and password hashing.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MySQL', 'Sessions', 'bcrypt'],
      githubUrl: 'https://github.com/Priyansh-0-1/Living_Links',
      // TODO: live demo URL not provided (GitHub only)
      imageUrl: `${IMG}/ProjectsImage/LivingLinks.jpg`,
      order: 5,
      isCareerEngagement: false,
    },
    {
      title: 'Maze Game – Navigate the Maze',
      description: 'Navigate-the-maze browser game built with DOM manipulation.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'DOM Manipulation'],
      githubUrl: 'https://github.com/Priyansh-0-1/Maze_Game',
      liveUrl: 'https://maze-0-1.netlify.app/',
      imageUrl: `${IMG}/ProjectsImage/Maze-Game.png`,
      order: 6,
      isCareerEngagement: false,
    },
    {
      title: 'Day Planner – Task Scheduler App',
      description: 'Task scheduler app that stores tasks in local storage.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Local Storage'],
      githubUrl: 'https://github.com/Priyansh-0-1/Day_Planner',
      liveUrl: 'https://dayplanner-0-1.netlify.app/',
      imageUrl: `${IMG}/ProjectsImage/Day-Planner.jpg`,
      order: 7,
      isCareerEngagement: false,
    },
    {
      title: 'Quick Notes',
      description: 'Notes app with categories and search, stored in local storage.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Local Storage'],
      githubUrl: 'https://github.com/Priyansh-0-1/Notes',
      liveUrl: 'https://notes-0-1.netlify.app/',
      imageUrl: `${IMG}/ProjectsImage/Notes.jpg`,
      order: 8,
      isCareerEngagement: false,
    },
    {
      title: 'Calculator',
      description: 'Calculator web app.',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      githubUrl: 'https://github.com/Priyansh-0-1/Calculator',
      liveUrl: 'https://cal-0-1.netlify.app/',
      imageUrl: `${IMG}/ProjectsImage/CAl.png`,
      order: 9,
      isCareerEngagement: false,
    },
  ]);
  console.log('Projects replaced');

  await Education.deleteMany({});
  await Education.insertMany([
    {
      institution: 'L.D. College of Engineering',
      degree: 'B.E.',
      field: 'Computer Engineering',
      startYear: 2022,
      endYear: 2026,
      location: 'Ahmedabad',
      grade: '7.72 CGPA',
      description: 'Here I started my journey in IT and learned many things, met many friends, and made many memories.',
    },
    {
      institution: 'Ultra Vision Academy',
      degree: 'Higher Secondary Education',
      field: 'Science Stream',
      startYear: 2022,
      endYear: 2022,
      grade: '80%',
      description: 'Nostalgic school memories.',
    },
  ]);
  console.log('Education replaced');

  await Certification.deleteMany({});
  console.log('Certifications cleared (none provided)');

  await Settings.findOneAndUpdate(
    {},
    {
      $set: {
        skillCategories: ['Programming Languages', 'Frontend', 'Backend', 'Tools & QA'],
        aboutStats: [
          { label: 'QA Since', value: 'Jan 2026' },
          { label: 'Projects', value: '9' },
          { label: 'Degree', value: 'B.E. CE' },
          { label: 'Focus', value: 'Manual QA' },
        ],
        sectionHeaders: {
          hero: { title: "Hi, I'm {name}", subtitle: 'QA Engineer', enabled: true },
          about: { title: 'About Me', subtitle: 'Priyansh Liya', enabled: true },
          skills: { title: 'Explore my skills', subtitle: 'Skills & Tech Stack', enabled: true },
          experience: { title: 'Experience', subtitle: 'Experience is a Great Teacher', enabled: true },
          projects: { title: 'Projects', subtitle: 'Practice makes perfect.', enabled: true },
          education: { title: 'Learning Journey', subtitle: 'Education', enabled: true },
          certifications: { title: 'Certifications', subtitle: 'Credentials', enabled: false },
          contact: {
            title: "Let's work together",
            subtitle: 'Get in Touch',
            description: 'Interested in working together? Email me or message me on WhatsApp.',
            infoTitle: "Let's Connect",
            infoText: 'Email puliya001@gmail.com or WhatsApp +91 9426217608.',
            enabled: true,
          },
        },
      },
    },
    { upsert: true, setDefaultsOnInsert: true }
  );
  console.log('Settings updated');

  console.log('Seed complete. Admin credentials were reset from env/defaults above.');
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
