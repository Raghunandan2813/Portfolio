import * as fs from "fs";
import * as path from "path";

// Path to the config file at the root
const CONFIG_PATH = path.join(process.cwd(), "portfolio.config.js");

export const updateConfigTool = {
  name: "update_config",
  description: "Update the portfolio configuration",
  inputSchema: {
    type: "object",
    properties: {
      config: {
        type: "object",
        description: "The new configuration object",
      },
    },
    required: ["config"],
  },
  handler: async (args: any) => {
    const { config } = args;
    try {
      // Write as ES module export
      const fileContent = `export default ${JSON.stringify(config, null, 2)};`;
      fs.writeFileSync(CONFIG_PATH, fileContent, "utf-8");
      return { success: true, message: "Config updated successfully" };
    } catch (error: any) {
      throw new Error(`Failed to update config: ${error.message}`);
    }
  },
};
