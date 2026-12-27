// dprint runs this on Markdown after its Markdown plugin, which can indent lists only by 4 spaces.
// It turns each of those levels into a hard tab, and leaves front matter and the text inside code blocks alone.
const lines = (await Bun.stdin.text()).split("\n");
let frontMatter = lines[0].trimEnd() === "---";
let fence = "";
let fenceDepth = 0;

const output = lines.map((line, index) => {
	if (frontMatter) {
		if (index > 0 && line.trimEnd() === "---") frontMatter = false;
		return line;
	}
	let depth = Math.floor(line.match(/^ */)![0].length / 4);
	const [, mark, info] = line.trim().match(/^(`{3,}(?!.*`)|~{3,})(.*)$/) ?? [];
	if (fence) {
		depth = Math.min(depth, fenceDepth);
		if (mark?.startsWith(fence) && !info) fence = "";
	} else if (mark) {
		fence = mark;
		fenceDepth = depth;
	}
	return "\t".repeat(depth) + line.slice(depth * 4);
});
await Bun.write(Bun.stdout, output.join("\n"));
