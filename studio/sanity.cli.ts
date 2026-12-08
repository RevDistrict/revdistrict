import { defineCliConfig } from "sanity/cli";
export default defineCliConfig({
  deployment: { appId: "pvdh4jq3vaeljd8co0gwxow4" },
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || "preview",
  },
  studioHost: process.env.SANITY_STUDIO_HOST,
});
