const { convert } = require("@asciidoctor/core");

const text = `[source,ruby]
puts "Hello, World!"`;

(async () => {
	const html = await convert(text, { template_dir: "./templates" });
	console.log(html);
})();
