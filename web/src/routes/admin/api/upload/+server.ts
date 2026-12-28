import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types.js';

import {
	CLOUDINARY_CLOUD_NAME,
	CLOUDINARY_API_KEY,
	CLOUDINARY_API_SECRET
} from '$app/env/private';

import cloudinary from 'cloudinary';

const MAX_BYTES = 10 * 1024 * 1024;

// Image upload for the editor (paste, drag & drop, cover image). Admin-only (hooks.server.ts).
export const POST: RequestHandler = async ({ request }) => {
	if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
		error(503, 'Cloudinary is not configured (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET)');
	}

	const form = await request.formData();
	const file = form.get('file');
	// Blob check (not File) so it also works on Node 18, where File isn't a global.
	if (!(file instanceof Blob)) error(400, 'file is required');
	if (!file.type.startsWith('image/')) error(415, 'Only images can be uploaded');
	if (file.size > MAX_BYTES) error(413, 'Images must be 10 MB or smaller');

	cloudinary.v2.config({
		cloud_name: CLOUDINARY_CLOUD_NAME,
		api_key: CLOUDINARY_API_KEY,
		api_secret: CLOUDINARY_API_SECRET,
		secure: true
	});

	const buffer = Buffer.from(await file.arrayBuffer());
	const result = await new Promise<cloudinary.UploadApiResponse>((resolve, reject) => {
		cloudinary.v2.uploader
			.upload_stream({ folder: 'blog', resource_type: 'image' }, (err, res) =>
				err || !res ? reject(err ?? new Error('Upload failed')) : resolve(res)
			)
			.end(buffer);
	}).catch((e) => {
		console.error('Cloudinary upload failed', e);
		error(502, 'Upload to Cloudinary failed');
	});

	// f_auto,q_auto: Cloudinary serves the best format and quality for each browser.
	const url = result.secure_url.replace('/upload/', '/upload/f_auto,q_auto/');
	return Response.json({ url, width: result.width, height: result.height });
};
