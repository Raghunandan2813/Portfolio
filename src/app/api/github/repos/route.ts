import { NextResponse } from "next/server";
import { Octokit } from "octokit";

export const dynamic = 'force-dynamic';

const GITHUB_USERNAME = "Raghunandan2813";

export async function GET() {
  const octokit = new Octokit();
  try {
    const response = await octokit.rest.repos.listForUser({
      username: GITHUB_USERNAME,
      sort: "updated",
      per_page: 100,
    });
    
    // Return a simplified list to keep it clean
    const repos = response.data.map((repo: any) => ({
      name: repo.name,
      description: repo.description,
      html_url: repo.html_url,
      homepage: repo.homepage,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language,
      updated_at: repo.updated_at,
      topics: repo.topics || [],
    }));
    
    return NextResponse.json(repos);
  } catch (error: any) {
    return NextResponse.json(
      { error: `Failed to fetch repos: ${error.message}` },
      { status: 500 }
    );
  }
}
