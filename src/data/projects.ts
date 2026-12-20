export interface Project {
  name: string;
  summary: string;
  stack: string[];
  /** Write-up on this site, if there is one. */
  post?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    name: 'URL Shortener',
    summary:
      'A Spring Boot service that turns long links into short ones, redirects visitors, and records each visit. Built mostly by guiding Copilot.',
    stack: ['Spring Boot', 'Postgres', 'Docker'],
    post: '/blog/2026/10/10/url-shortener',
    repo: 'https://github.com/colingillette/url-shortener',
  },
];
