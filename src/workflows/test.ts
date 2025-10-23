import { sleep } from "workflow";

export async function testWorkflow(name: string) {
	"use workflow";

	const output = await id();

	return { str: `${name} ${output}` };
}

async function id() {
	"use step";

	await sleep("5s");

	return Math.random();
}
