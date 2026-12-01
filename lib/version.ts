import { createRequire } from "node:module";
import path from "node:path";
import pkg from "../package.json";

export type VersionInfo = {
  app: { name: string; version: string };
  nextjs: { version: string };
  chart: { name: string; version: string };
};

function nextVersion(): string {
  // Resolved at runtime so the value reflects the installed package, not the build.
  const require = createRequire(path.join(process.cwd(), "package.json"));
  return require("next/package.json").version;
}

export function getVersionInfo(): VersionInfo {
  return {
    app: { name: pkg.name, version: pkg.version },
    nextjs: { version: nextVersion() },
    chart: {
      name: process.env.HELM_CHART_NAME || "unknown",
      version: process.env.HELM_CHART_VERSION || "unknown",
    },
  };
}
