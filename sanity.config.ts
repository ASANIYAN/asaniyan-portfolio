import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || "5f85eaf7";
const dataset = import.meta.env.VITE_SANITY_DATASET || "production";

export default defineConfig({
  name: "default",
  title: "Build Log",
  basePath: "/studio",

  projectId,
  dataset,

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
});
