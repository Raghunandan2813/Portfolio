import { Octokit } from "octokit";

const GITHUB_USERNAME = "Raghunandan2813";

export const getReadmeTool = {
  name: "get_readme",
  description: "Fetch README content for a specific repo",
  inputSchema: {
    type: "object",
    properties: {
      repo: {
        type: "string",
        description: "The name of the repository",
      },
    },
    required: ["repo"],
  },
  handler: async (args: any) => {
    const { repo } = args;
    const octokit = new Octokit();
    try {
      const response = await octokit.rest.repos.getReadme({
        owner: GITHUB_USERNAME,
        repo: repo,
        mediaType: {
          format: "raw", // Get raw content
        },
      });
      
      // The response.data will be the raw string content when using mediaType raw
      return { content: response.data };
    } catch (error: any) {
      throw new Error(`Failed to fetch README for ${repo}: ${error.message}`);
    }
  },
};
