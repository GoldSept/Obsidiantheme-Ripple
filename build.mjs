import { readFileSync, watch, writeFileSync, renameSync } from 'node:fs';
import { transformSync } from 'esbuild';
import postcss from 'postcss';

const source = new URL('./src/', import.meta.url);
const manifest = new URL('modules.json', source);

function writeOutput(name, css) {
	const output = new URL(`./${name}`, import.meta.url);
	const temporary = new URL(`./${name}.${process.pid}.tmp`, import.meta.url);
	writeFileSync(temporary, css);
	renameSync(temporary, output);
}

function build() {
	const modules = JSON.parse(readFileSync(manifest, 'utf8'));
	if (!Array.isArray(modules) || !modules.length || new Set(modules).size !== modules.length) {
		throw new Error('src/modules.json 应为非空的模块路径数组，且每项唯一');
	}
	const sections = modules.map(name => {
		if (typeof name !== 'string' || !/^(?:[a-z0-9-]+\/)+[a-z0-9-]+\.css$/.test(name)) {
			throw new Error(`无效的 CSS 模块路径 ${name}`);
		}
		const css = readFileSync(new URL(name, source), 'utf8').replaceAll('\r\n', '\n').trimEnd();
		return `/* src/${name} */\n\n${css}`;
	});
	const combined = sections.join('\n\n') + '\n';
	const settings = [];
	const stylesheet = postcss.parse(combined, { from: 'theme.source.css' });
	stylesheet.walkComments(comment => {
		if (/^@settings(?:\s|$)/.test(comment.text)) {
			const { start, end } = comment.source;
			settings.push(combined.slice(start.offset, end.offset));
			comment.remove();
		}
	});
	const { code, warnings } = transformSync(stylesheet.toString(), {
		loader: 'css',
		sourcefile: 'theme.source.css',
		minifyWhitespace: true,
		legalComments: 'inline',
	});
	if (warnings.length) {
		throw new Error(warnings.map(({ text }) => text).join('\n'));
	}

	writeOutput('theme.source.css', combined);
	writeOutput('theme.css', [code.trimEnd(), ...settings].join('\n\n') + '\n');
	console.log('已生成 theme.css 和 theme.source.css');
}

build();
if (process.argv.includes('--watch')) {
	let timer;
	watch(source, { recursive: true }, (event, filename) => {
		if (event !== 'rename' && filename && filename !== 'modules.json' && !filename.endsWith('.css')) return;
		clearTimeout(timer);
		timer = setTimeout(() => {
			try {
				build();
			} catch (error) {
				console.error(error.message);
			}
		}, 100);
	});
}
