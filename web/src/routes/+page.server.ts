import type { PageServerLoad } from './$types';
import { getLatestArticle } from '$lib/api/getAllExternalArticles';
import getCourses, { getLatestCourse } from '$lib/api/getEggheadCourses';
import { getLatest } from '$lib/api/getPodcast';
import { getLatestPost } from '$lib/api/getPosts';
import getFavorites from '$lib/api/getFavorites';

async function getLatestContent() {
	try {
		const postP = getLatestPost();

		const courseP = getLatestCourse();
		const articleP = getLatestArticle();
		const cafeConTechP = getLatest('https://anchor.fm/s/a1ac9eb8/podcast/rss');
		const controlRemotoP = await getLatest('https://anchor.fm/s/5cfb84c8/podcast/rss');
		const promises = [postP, courseP, articleP, cafeConTechP, controlRemotoP];
		const [post, course, article, cafeConTech, controlRemoto] = await Promise.all(promises);
		return [
			{
				/* post */ href: post.slug,
				image: post.banner,
				title: post.title,
				tag: 'Post'
			},
			{
				/* article*/
				href: article.url,
				image: article.image,
				title: article.title,
				tag: `published at: ${article.tag}`
			},
			{
				/* Cafe con Tech*/
				href: cafeConTech.url,
				image: cafeConTech.image,
				title: cafeConTech.title,
				tag: 'Podcast: Café con Tech'
			},
			{
				/* egghead */ href: course.url + '?af=4cexzz',
				image: course.image,
				title: course.title,
				tag: 'Egghead Course'
			},
			{
				/* Control Remoto*/
				href: controlRemoto.url,
				image: controlRemoto.image,
				title: controlRemoto.title,
				tag: 'Podcast: Control Remoto'
			}
		];

	} catch (e) {
		console.error(e);
		// @TODO Should it Throw?
		return [];
	}
}

export const load: PageServerLoad = async () => {
	try {

		const latestP = getLatestContent();
		const favoritesP = getFavorites();
		const featuredP = getCourses();
		const [latest, favorites, courses] = await Promise.all([latestP, favoritesP, featuredP]);
		const featured = courses.find((item) => item.featured);
		return {
			latest,
			favorites,
			featured,
		};
	} catch (e) {
		console.error(e);
		return {
			status: 500,
			errors: {
				error: new Error(e.message)
			}
		};
	}
};

export const config = {
	isr: {
		expiration: 60
	}
};
