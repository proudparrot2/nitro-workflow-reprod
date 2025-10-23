import { defineNitroConfig } from "nitro/config";

export default defineNitroConfig({
	preset: "bun",
	output: { dir: "out" },
	modules: ["workflow/nitro"],
});
