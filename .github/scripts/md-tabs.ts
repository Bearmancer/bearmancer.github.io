// dprint runs this on Markdown after its Markdown plugin, which can indent lists only by 4 spaces.
// It turns each of those levels into a hard tab. Spaces inside front matter, code and HTML are content, and stay.
const lines = (await Bun.stdin.text()).split("\n");

// The renderer knows no front matter, and tabs would break its YAML.
const closing = lines[0].trimEnd() === "---"
	? lines.findIndex((line, index) => index > 0 && line.trimEnd() === "---")
	: -1;

// How many of a line's leading spaces reach the rendered page: a marker after them shows where they end.
function contentSpaces(index: number, indent: string): number {
	const marked = lines.with(index, `${indent}\uE000${lines[index].slice(indent.length)}`);
	return Bun.markdown.html(marked.slice(closing + 1).join("\n")).match(/( *)\uE000/)![1].length;
}

const output = lines.map((line, index) => {
	const indent = line.match(/^ */)![0];
	if (index <= closing || indent.length < 4 || !line.trim()) return line;
	// A tab that also covers a few content spaces still renders them.
	const depth = Math.min(
		Math.ceil((indent.length - contentSpaces(index, indent)) / 4),
		Math.floor(indent.length / 4),
	);
	return "\t".repeat(depth) + line.slice(depth * 4);
});
await Bun.write(Bun.stdout, output.join("\n"));
