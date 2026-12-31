import { redirect } from '@sveltejs/kit';
import { topicHref } from '#lib/article.ts';
import type { RequestHandler } from './$types';

/** Old links to topics with a slash (/topic/async/await) go to the current address (/topic/async-await). */
export const GET: RequestHandler = ({ params }) => redirect(301, topicHref(`${params.tag}/${params.rest}`));
