import { createFileRoute } from "@tanstack/react-router";
import { start } from "workflow/api";
import { testWorkflow } from "../workflows/test";

export const Route = createFileRoute("/workflow")({
	server: {
		handlers: {
			GET: async () => {
				await start(testWorkflow, ["Johnny"]);
				return new Response("hi");
			},
		},
	},
});
