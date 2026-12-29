import { GITHUB_USER, HIDDEN_REPOS, REPO_GROUPS, REPO_OVERRIDES } from '../config/projects';

export interface Repo {
  name: string;
  title: string;
  description: string;
  url: string;
  homepage?: string;
  language?: string;
  topics: string[];
  isFork: boolean;
  isArchived: boolean;
  pushedAt: Date;
  groupId: string;
}

const PER_PAGE = 100;

async function fetchPage(page: number): Promise<any[]> {
  // The token only raises the rate limit in CI: this endpoint lists public repositories only.
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?type=owner&sort=pushed&per_page=${PER_PAGE}&page=${page}`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'portfolio-build',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(15_000),
    },
  );
  if (!response.ok) {
    throw new Error(`GitHub API answered ${response.status} ${response.statusText}`);
  }
  return response.json();
}

const groupOf = (name: string) => REPO_GROUPS.find(({ prefix }) => name.startsWith(prefix))!;

/** `study-java-exercism` -> `Java Exercism` */
function toTitle(name: string, prefix: string): string {
  return name
    .slice(prefix.length)
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function toRepo(raw: any): Repo {
  const group = groupOf(raw.name);
  const override = REPO_OVERRIDES[raw.name] ?? {};
  return {
    name: raw.name,
    title: override.title ?? toTitle(raw.name, group.prefix),
    // GitHub descriptions are plain text, but some contain Markdown emphasis.
    description: override.description ?? (raw.description ?? '').replace(/\*\*|`/g, ''),
    url: raw.html_url,
    homepage: /^https?:\/\//.test(raw.homepage ?? '') ? raw.homepage : undefined,
    language: raw.language ?? undefined,
    topics: raw.topics ?? [],
    isFork: raw.fork,
    isArchived: raw.archived,
    pushedAt: new Date(raw.pushed_at),
    groupId: group.id,
  };
}

async function loadRepos(): Promise<Repo[]> {
  const raw: any[] = [];
  try {
    for (let page = 1; ; page++) {
      const batch = await fetchPage(page);
      raw.push(...batch);
      if (batch.length < PER_PAGE) break;
    }
  } catch (error) {
    // Failing the build keeps the last good deploy online instead of publishing an empty page.
    if (import.meta.env.PROD) throw error;
    console.warn('[github] Could not load repositories:', error);
    return [];
  }

  return raw
    .filter((repo) => repo.private === false && !HIDDEN_REPOS.includes(repo.name))
    // Forks count only when renamed to the project/study pattern, which marks them as my own work.
    .filter((repo) => !repo.fork || groupOf(repo.name).prefix !== '')
    .map(toRepo)
    .sort((a, b) => b.pushedAt.valueOf() - a.pushedAt.valueOf());
}

let cache: Promise<Repo[]> | undefined;

/** Public repositories, most recently pushed first. Fetched once per build. */
export function getRepos(): Promise<Repo[]> {
  return (cache ??= loadRepos());
}

/** The repository a post names in its `repo` frontmatter, if it is public and listed. */
export async function getPostRepo(repoName?: string): Promise<Repo | undefined> {
  if (!repoName) return undefined;
  const repo = (await getRepos()).find(({ name }) => name === repoName);
  if (!repo) console.warn(`[github] No public repository "${repoName}"; its post link is omitted.`);
  return repo;
}
