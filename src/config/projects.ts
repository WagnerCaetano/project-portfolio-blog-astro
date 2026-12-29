/**
 * What the /projects/ page shows. Repositories come from the public GitHub API at build time,
 * so a new `project-*` or `study-*` repository appears on the next deploy without any change here.
 */
export const GITHUB_USER = 'WagnerCaetano';

/** Public repositories that should never be listed. */
export const HIDDEN_REPOS = ['WagnerCaetano'];

/** Page sections, in order. The first matching prefix wins; '' collects everything else. */
export const REPO_GROUPS = [
  {
    id: 'projects',
    prefix: 'project-',
    title: 'Projects',
    description: 'Extensions, apps, mods and tools I have built.',
  },
  {
    id: 'studies',
    prefix: 'study-',
    title: 'Studies',
    description: 'Experiments, study guides and proofs of concept from what I am learning.',
  },
  {
    id: 'other',
    prefix: '',
    title: 'Other repositories',
    description: 'Templates and older work.',
  },
] as const;

/**
 * Optional text for a repository, by name. Prefer editing the description on GitHub;
 * use this when the generated title reads badly or GitHub has no description.
 */
export const REPO_OVERRIDES: Record<string, { title?: string; description?: string }> = {
  'project-portfolio-blog-astro': {
    title: 'Portfolio & Blog',
    description: 'This website: portfolio, resume and blog built with Astro and Tailwind CSS.',
  },
  'project-recycler-bench-mod': {
    description:
      'A Minecraft mod that adds a bench to recycle tools and armor back into part of their crafting ingredients.',
  },
  'project-xp-ring-mod': { title: 'XP Ring Mod' },
  'project-yt-video-speed': { title: 'YouTube Video Speed' },
  'project-minepackloggd': { title: 'MinePackLoggd' },
  'project-university-simple-website': { description: 'A college website built with Angular.' },
  'study-java-bff-configmap-hazelcast': { title: 'Java BFF: ConfigMap & Hazelcast' },
  'study-java-bff-jvm-tuning': { title: 'Java BFF: JVM Tuning' },
  'study-adb-mitmproxy': { title: 'ADB & mitmproxy' },
  'study-aws-certified-developer': { title: 'AWS Certified Developer' },
  'study-facial-recognition-aws': { title: 'Facial Recognition with AWS' },
  'study-lambda-step-function-AWS': { title: 'AWS Lambda & Step Functions' },
  'study-technician-course': {
    description: 'Coursework from my technical degree at Colégio Técnico de Campinas (Cotuca).',
  },
  'TCC-Curso-Tecnico-2019': {
    title: 'Technical Course Final Project (2019)',
    description: 'Final project of my technical degree in systems development.',
  },
};
