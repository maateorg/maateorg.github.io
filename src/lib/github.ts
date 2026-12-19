export interface Repo {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  updated: string;
}

/**
 * Fetches public, non-fork repositories at build time, so the "All projects"
 * list updates itself every time the site is rebuilt.
 * Returns an empty list if GitHub can't be reached; the site still builds.
 */
export async function getRepos(user: string): Promise<Repo[]> {
  try {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
    if (import.meta.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${import.meta.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, { headers });
    if (!res.ok) return [];
    const data: any[] = await res.json();
    return data
      .filter((r) => !r.fork && !r.archived && r.name !== `${user}.github.io` && r.name !== user)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        homepage: r.homepage || null,
        language: r.language,
        topics: r.topics ?? [],
        stars: r.stargazers_count,
        updated: r.pushed_at,
      }));
  } catch {
    return [];
  }
}
