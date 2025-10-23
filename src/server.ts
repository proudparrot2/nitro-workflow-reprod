import handler from "@tanstack/react-start/server-entry";
import { createEmbeddedWorld } from "@workflow/world-local";

createEmbeddedWorld({
	dataDir: "./.workflow_data",
	port: 3001,
});

export default {
	fetch(req: Request) {
		return handler.fetch(req);
	},
};
