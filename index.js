import { convert } from "@asciidoctor/core";

const text = `[source,ruby]
puts "Hello, World!"`;

const html = await convert(text, { template_dir: "./templates" });

console.log(html);
