import type { PageServerLoad } from './$types';
import { builder, client } from '$lib/utils/sanityClient';
import z from 'zod';
import { error } from '@sveltejs/kit';

const Page = z.object({
	text: z.any(),
	title: z.string(),
	keywords: z.array(z.string()).nullable(),
	description: z.string().nullable(),
	header: z
		.object({
			asset: z
				.object({
					_ref: z.string()
				})
				.nullable()
		})
		.nullable()
});

// Legacy Sanity pages, served in Spanish (the site is Spanish-first; no language cookie).
async function getPage(slug: string) {
	return client.fetch(
		`*[_type == "page" && slug == $slug && language match "es"][0]{
            text, title, keywords, description, header
        }`,
		{ slug }
	);
}

export const load: PageServerLoad = async ({ params }) => {
	const { slug } = params;

	const result = await getPage(slug);
	if (result) {
		const page = Page.parse(result);
		return {
			// content: compiled.code,
			...page,
			header: page.header ? builder.image(page.header).url() : null,
			slug
		};
	}
	error(404, 'Not found');
};
