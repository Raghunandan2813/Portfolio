import { getReposTool } from "./tools/get_repos.js";
import { getContributionsTool } from "./tools/get_contributions.js";
import { getReadmeTool } from "./tools/get_readme.js";

async function test() {
  console.log("=== Testing get_repos ===");
  try {
    const repos = await getReposTool.handler({});
    console.log(`Success! Found ${repos.length} repos.`);
    if (repos.length > 0) {
      console.log(`First repo: ${repos[0].name}`);
    }
  } catch (error: any) {
    console.error(`Error testing get_repos: ${error.message}`);
  }

  console.log("\n=== Testing get_contributions ===");
  try {
    const contributions = await getContributionsTool.handler({});
    console.log(`Success! Total contributions: ${contributions.totalContributions}`);
  } catch (error: any) {
    console.error(`Error testing get_contributions: ${error.message}`);
  }

  console.log("\n=== Testing get_readme ===");
  try {
    // Using the example repo requested by the user
    const readme = await getReadmeTool.handler({ repo: "ai-interview-coach" });
    console.log(`Success! README content length: ${readme.content.length}`);
    console.log("Snippet:", readme.content.substring(0, 100) + "...");
  } catch (error: any) {
    console.error(`Error testing get_readme: ${error.message}`);
  }
}

test();
