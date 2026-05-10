import { Octokit } from "octokit";

const GITHUB_USERNAME = "Raghunandan2813";

export const getContributionsTool = {
  name: "get_contributions",
  description: "Fetch contribution graph data for the user",
  inputSchema: {
    type: "object",
    properties: {},
  },
  handler: async (args: any) => {
    // Note: GraphQL API typically requires a token.
    // If process.env.GITHUB_TOKEN is not set, this may fail.
    const octokit = new Octokit();
    try {
      const query = `
        query($username: String!) {
          user(login: $username) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    contributionCount
                    date
                    color
                  }
                }
              }
            }
          }
        }
      `;
      
      const response: any = await octokit.graphql(query, {
        username: GITHUB_USERNAME,
      });
      
      return response.user.contributionsCollection.contributionCalendar;
    } catch (error: any) {
      throw new Error(`Failed to fetch contributions: ${error.message}. Make sure GITHUB_TOKEN is set for GraphQL queries.`);
    }
  },
};
