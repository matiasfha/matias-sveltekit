// Guest articles on other sites, snapshotted from the retired Sanity CMS on 2026-12-23.
// The images still live on cdn.sanity.io.
import articles from '$lib/data/externalArticles.json';

export type ExternalArticle = (typeof articles)[number];

export default async function getArticles(): Promise<ExternalArticle[]> {
	return articles;
}
