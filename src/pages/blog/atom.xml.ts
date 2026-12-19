import type { APIRoute } from 'astro';
import { render } from 'astro:content';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { getPosts, postPath } from '../../lib/posts';

const escape = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
	const base = (site?.toString() ?? 'https://colingillette.com/').replace(/\/$/, '');
	const posts = await getPosts();
	const container = await AstroContainer.create();

	const entries = await Promise.all(
		posts.map(async (post) => {
			const { Content } = await render(post);
			const html = await container.renderToString(Content);
			const url = `${base}${postPath(post)}`;
			return `	<entry>
		<title>${escape(post.data.title)}</title>
		<link href="${url}" />
		<updated>${post.data.date.toISOString()}</updated>
		<id>${url}</id>
		<content type="html">${escape(html)}</content>
	</entry>`;
		}),
	);

	const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
	<title>Colin Gillette's Blog</title>
	<link href="${base}/blog/atom.xml" rel="self" />
	<link href="${base}/blog" />
	<updated>${new Date().toISOString()}</updated>
	<id>${base}/blog</id>
	<author>
		<name>Colin Gillette</name>
	</author>
${entries.join('\n')}
</feed>
`;
	return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
};
