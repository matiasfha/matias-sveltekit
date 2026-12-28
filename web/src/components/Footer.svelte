<script lang="ts">
	import { CONTACT_EMAIL, SOCIAL } from '#lib/site.ts';
	import { page } from '$app/state';
	import { PRODUCTS_LIVE } from '#lib/products.ts';
	import NewsletterBox from './NewsletterBox.svelte';

	// Compact signup in the footer, except where the page itself is the signup (or private).
	const showNewsletter = $derived(
		page.data.newsletterEnabled &&
			!page.error &&
			!['/newsletter', '/escaner-ley-21719'].includes(page.url.pathname) &&
			!page.url.pathname.startsWith('/admin')
	);

	const currentYear = new Date().getFullYear();

	const allColumns = [
		{
			title: 'Explora',
			links: [
				{ label: 'Blog', href: '/blog' },
				{ label: 'Skills para agentes', href: '/skills' },
				{ label: 'Escáner Ley 21.719', href: '/escaner-ley-21719' },
				{ label: PRODUCTS_LIVE ? 'Cursos y talleres' : 'Cursos', href: '/cursos' },
				{ label: 'Links', href: '/links' },
				{ label: 'Newsletter', href: '/newsletter' },
				{ label: 'Usos', href: '/uses' }
			]
		},
		{
			title: 'Trabajo',
			links: [
				{ label: 'Trabaja conmigo', href: '/trabaja-conmigo' },
				{ label: 'Sobre mí', href: '/sobre-mi' },
				{ label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }
			]
		},
		{
			title: 'Conecta',
			links: [
				{ label: 'LinkedIn', href: SOCIAL.linkedin },
				{ label: 'GitHub', href: SOCIAL.github },
				{ label: 'YouTube', href: SOCIAL.youtube },
				{ label: 'X (Twitter)', href: SOCIAL.x },
				{ label: 'RSS', href: '/rss.xml' }
			]
		}
	];
	const columns = $derived(
		allColumns.map((c) => ({
			...c,
			links: c.links.filter((l) => l.href !== '/newsletter' || page.data.newsletterEnabled)
		}))
	);
</script>

<footer class="mt-24 border-t border-zinc-200/60 dark:border-zinc-800/40">
	<div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
		<div class="grid grid-cols-1 gap-8 md:grid-cols-5 md:gap-12">
			<div class="space-y-4 md:col-span-2">
				<p class="text-lg font-bold text-zinc-900 dark:text-zinc-100">Matías Hernández</p>
				<p class="max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
					Ingeniería AI-native para equipos de software en LatAm. Escribo, enseño y ayudo a equipos a trabajar
					con agentes en código de producción.
				</p>
				{#if showNewsletter}
					<div class="max-w-sm pt-2"><NewsletterBox variant="compact" tag="footer" /></div>
				{/if}
			</div>

			{#each columns as column}
				<div class="space-y-3">
					<h3 class="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-200">
						{column.title}
					</h3>
					<ul class="space-y-0.5 text-sm">
						{#each column.links as link}
							{@const external = link.href.startsWith('http')}
							<li>
								<a
									href={link.href}
									target={external ? '_blank' : undefined}
									rel={external ? 'noopener noreferrer' : undefined}
									class="inline-block py-1.5 text-zinc-600 transition hover:text-zinc-950 hover:underline dark:text-zinc-400 dark:hover:text-white"
								>
									{link.label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200/60 pt-8 text-xs text-zinc-600 dark:border-zinc-800/40 dark:text-zinc-400 sm:flex-row">
			<p>© {currentYear} Matías Hernández · <a href="/privacidad" class="hover:underline">Privacidad</a></p>
			<p>Hecho con SvelteKit y agentes de IA, desde Talca, Chile.</p>
		</div>
	</div>
</footer>
