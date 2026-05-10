import { Octokit } from "octokit";

// Hardcoded for now, will read from portfolio.config.js in Step 2
const GITHUB_USERNAME = "Raghunandan2813";

export const getReposTool = {
  name: "get_repos",
  description: "Fetch all GitHub repos for the user",
  inputSchema: {
    type: "object",
    properties: {},
  },
  handler: async (args: any) => {
    // Octokit will automatically use process.env.GITHUB_TOKEN if available
    const octokit = new Octokit();
    try {
      const response = await octokit.rest.repos.listForUser({
        username: GITHUB_USERNAME,
        sort: "updated",
        per_page: 100,
      });
      
      // Return a simplified list to keep it clean
      return response.data.map((repo: any) => ({
        name: repo.name,
        description: repo.description,
        html_url: repo.html_url,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language,
        updated_at: repo.updated_at,
      }));
    } catch (error: any) {
      throw new Error(`Failed to fetch repos: ${error.message}`);
    }
  },
};
