// Single place for contact details and links used across the site.

export const CONTACT_EMAIL = 'hola@matiashernandez.dev';

// TODO: replace with the real booking link (Cal.com, SavvyCal…) for the free 30-minute review.
export const BOOKING_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Revisión gratuita de 30 minutos')}`;

// Set once the scanner repo is public (planned for March 2027).
export const SCANNER_REPO_URL: string | null = null;

export const SOCIAL = {
	github: 'https://github.com/matiasfha',
	linkedin: 'https://linkedin.com/in/matiasfha',
	x: 'https://x.com/matiasfha',
	youtube: 'https://youtube.com/@matiasfha'
};

export const CREDENTIALS = [
	'17 años en software de producción',
	'Instructor en egghead.io',
	'Autor en Escuela Frontend',
	'Host de Café con Tech y Control Remoto'
];
