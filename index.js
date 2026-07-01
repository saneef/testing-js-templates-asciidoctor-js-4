import { Extensions, convert } from "@asciidoctor/core";

const registry = Extensions.create();
registry.block(function () {
	var self = this;
	self.named("shout");
	self.onContext("paragraph");
	self.process(function (parent, reader) {
		var lines = reader.getLines().map(function (l) {
			return l.toUpperCase();
		});
		return self.createBlock(parent, "paragraph", lines);
	});
});

const text = `[shout]\
\nSay it loud.\
\nSay it proud.`;

// 1
const htmlA = await convert(text, {
	extension_registry: registry,
});

// 2
const htmlB = await convert(text, {
	extension_registry: registry,
});

console.log(`Converted first:
${htmlA}`);
console.log(" ");
console.log(`Converted second:
${htmlB}`);
