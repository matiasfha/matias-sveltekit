<script lang="ts">
	import { onMount } from 'svelte';
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import {
		Save,
		ArrowLeft,
		ExternalLink,
		Link as LinkIcon,
		Bold,
		Italic,
		Heading2,
		Code,
		Quote,
		List,
		Image as ImageIcon,
		Video,
		Copy,
		Check,
		Mail,
		Trash2,
		Upload
	} from 'lucide-svelte';
	import MarkdownEditor, { type MarkdownEditorApi } from './MarkdownEditor.svelte';
	import { youtubeId } from '#lib/youtube.ts';
	import { THEMES } from '#lib/site.ts';

	interface ArticleData {
		id?: string;
		title: string;
		slug: string;
		description: string;
		content: string;
		banner: string;
		bannerCredit?: string | null;
		bannerCreditUrl?: string | null;
		lang: 'es' | 'en' | string;
		era?: 'actual' | 'archivo' | string;
		theme?: string | null;
		series?: string | null;
		seriesPart?: number | null;
		status: 'published' | 'draft' | string;
		tags: string[];
		translationId?: string | null;
		featured?: boolean | null;
		youtubeUrl?: string | null;
		shortUrl?: string | null;
		publishedAt: string;
		previewToken?: string | null;
		kitBroadcastId?: string | null;
	}

	let {
		article,
		isNew = false,
		kitConfigured = false
	}: { article: ArticleData; isNew?: boolean; kitConfigured?: boolean } = $props();

	// --- Form state -------------------------------------------------------
	let title = $state(article.title);
	let slug = $state(article.slug);
	let description = $state(article.description);
	let content = $state(article.content);
	let banner = $state(article.banner);
	let bannerCredit = $state(article.bannerCredit ?? '');
	let bannerCreditUrl = $state(article.bannerCreditUrl ?? '');
	let lang = $state(article.lang === 'en' ? 'en' : 'es');
	let era = $state(article.era === 'archivo' ? 'archivo' : 'actual');
	let theme = $state(article.theme ?? '');
	let series = $state(article.series ?? '');
	let seriesPart = $state<number | null>(article.seriesPart ?? null);
	let status = $state(article.status === 'published' ? 'published' : 'draft');
	let tags = $state(article.tags.join(', '));
	let translationId = $state(article.translationId ?? '');
	let featured = $state(!!article.featured);
	let youtubeUrl = $state(article.youtubeUrl ?? '');
	let shortUrl = $state(article.shortUrl ?? '');
	let publishedAtLocal = $state(toLocalInput(article.publishedAt));
	let slugTouched = $state(!isNew);

	let view = $state<'write' | 'split' | 'preview'>('split');
	let editorApi = $state<MarkdownEditorApi>();
	let formEl: HTMLFormElement;

	let saving = $state(false);
	let message = $state<{ kind: 'ok' | 'error'; text: string } | null>(
		page.url.searchParams.get('created') ? { kind: 'ok', text: 'Artículo creado.' } : null
	);

	// --- Derived ----------------------------------------------------------
	const snapshot = $derived(
		JSON.stringify({ title, slug, description, content, banner, bannerCredit, bannerCreditUrl, lang, era, theme, series, seriesPart, status, tags, translationId, featured, youtubeUrl, shortUrl, publishedAtLocal })
	);
	let savedSnapshot = $state('');
	const dirty = $derived(savedSnapshot !== '' && snapshot !== savedSnapshot);

	const publishedAtIso = $derived(publishedAtLocal ? new Date(publishedAtLocal).toISOString() : '');
	const isScheduled = $derived(status === 'published' && !!publishedAtLocal && new Date(publishedAtLocal) > new Date());
	const stateLabel = $derived(status === 'draft' ? 'Borrador' : isScheduled ? 'Programado' : 'Publicado');
	const wordCount = $derived(content.trim().split(/\s+/).filter(Boolean).length);
	const videoId = $derived(youtubeId(youtubeUrl));
	const previewUrl = $derived(
		article.previewToken && typeof window !== 'undefined'
			? `${window.location.origin}/preview/${article.previewToken}`
			: ''
	);

	function toLocalInput(iso: string) {
		const d = iso ? new Date(iso) : new Date();
		const pad = (n: number) => String(n).padStart(2, '0');
		return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
	}

	function slugify(text: string) {
		return text
			.toLowerCase()
			.normalize('NFD')
			.replace(/[̀-ͯ]/g, '')
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/(^-|-$)+/g, '');
	}

	$effect(() => {
		if (!slugTouched) slug = slugify(title);
	});

	// --- Live preview (same renderer as the public page) -------------------
	let previewHtml = $state('');
	let previewTimer: ReturnType<typeof setTimeout>;
	$effect(() => {
		const md = content;
		if (view === 'write') return;
		clearTimeout(previewTimer);
		previewTimer = setTimeout(async () => {
			const res = await fetch('/admin/api/render', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ content: md })
			});
			if (res.ok) previewHtml = (await res.json()).html;
		}, 400);
	});

	// --- Local backup so nothing is lost if the tab closes ------------------
	const backupKey = `article-backup:${article.id ?? 'new'}`;
	let backup = $state<{ at: string; data: Record<string, unknown> } | null>(null);
	let backupTimer: ReturnType<typeof setTimeout>;

	$effect(() => {
		const snap = snapshot;
		if (!dirty) return;
		clearTimeout(backupTimer);
		backupTimer = setTimeout(() => {
			localStorage.setItem(backupKey, JSON.stringify({ at: new Date().toISOString(), data: JSON.parse(snap) }));
		}, 800);
	});

	function restoreBackup() {
		if (!backup) return;
		const d = backup.data as Record<string, never>;
		({ title, slug, description, content, banner, bannerCredit = '', bannerCreditUrl = '', lang, era, theme, series, seriesPart, status, tags, translationId, featured, youtubeUrl, shortUrl, publishedAtLocal } = d);
		slugTouched = true;
		backup = null;
	}

	function discardBackup() {
		localStorage.removeItem(backupKey);
		backup = null;
	}

	onMount(() => {
		savedSnapshot = snapshot;
		const raw = localStorage.getItem(backupKey);
		if (raw) {
			try {
				const parsed = JSON.parse(raw);
				if (JSON.stringify(parsed.data) !== snapshot) backup = parsed;
				else localStorage.removeItem(backupKey);
			} catch {
				localStorage.removeItem(backupKey);
			}
		}

		const onKey = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
				e.preventDefault();
				formEl.requestSubmit();
			}
		};
		const onUnload = (e: BeforeUnloadEvent) => {
			if (dirty) e.preventDefault();
		};
		window.addEventListener('keydown', onKey);
		window.addEventListener('beforeunload', onUnload);
		return () => {
			window.removeEventListener('keydown', onKey);
			window.removeEventListener('beforeunload', onUnload);
		};
	});

	// --- Images -----------------------------------------------------------
	async function uploadImage(file: File): Promise<string> {
		const body = new FormData();
		body.append('file', file);
		const res = await fetch('/admin/api/upload', { method: 'POST', body });
		if (!res.ok) throw new Error((await res.json().catch(() => null))?.message ?? 'Upload failed');
		return (await res.json()).url;
	}

	function pickFile(onFile: (file: File) => void) {
		const input = document.createElement('input');
		input.type = 'file';
		input.accept = 'image/*';
		input.onchange = () => input.files?.[0] && onFile(input.files[0]);
		input.click();
	}

	let uploadingCover = $state(false);
	function uploadCover() {
		pickFile(async (file) => {
			uploadingCover = true;
			try {
				banner = await uploadImage(file);
			} catch (e) {
				message = { kind: 'error', text: e instanceof Error ? e.message : 'Upload failed' };
			} finally {
				uploadingCover = false;
			}
		});
	}

	function insertImage() {
		pickFile(async (file) => {
			try {
				const url = await uploadImage(file);
				editorApi?.insert(`![${file.name.replace(/\.[^.]+$/, '')}](${url})\n`);
			} catch (e) {
				message = { kind: 'error', text: e instanceof Error ? e.message : 'Upload failed' };
			}
		});
	}

	function insertYouTube() {
		const url = prompt('Link del video de YouTube');
		const id = youtubeId(url);
		if (id) editorApi?.insert(`\n<YouTube id="${id}" />\n`);
	}

	function insertLink() {
		const url = prompt('URL del enlace', 'https://');
		if (url) editorApi?.wrap('[', `](${url})`, 'texto del enlace');
	}

	let copied = $state(false);
	async function copyPreview() {
		await navigator.clipboard.writeText(previewUrl);
		copied = true;
		setTimeout(() => (copied = false), 1500);
	}

	const toolbar = [
		{ icon: Heading2, label: 'Subtítulo', run: () => editorApi?.prefixLines('## ') },
		{ icon: Bold, label: 'Negrita', run: () => editorApi?.wrap('**') },
		{ icon: Italic, label: 'Cursiva', run: () => editorApi?.wrap('_') },
		{ icon: LinkIcon, label: 'Enlace', run: insertLink },
		{ icon: Code, label: 'Bloque de código', run: () => editorApi?.wrap('\n```ts\n', '\n```\n', 'código') },
		{ icon: Quote, label: 'Cita', run: () => editorApi?.prefixLines('> ') },
		{ icon: List, label: 'Lista', run: () => editorApi?.prefixLines('- ') },
		{ icon: ImageIcon, label: 'Imagen (también puedes pegar o arrastrar)', run: insertImage },
		{ icon: Video, label: 'Video de YouTube', run: insertYouTube }
	];

	const inputClass =
		'w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white';
	const labelClass = 'block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5';
</script>

<div class="space-y-5">
	<!-- Top bar -->
	<div class="sticky top-16 z-30 -mx-4 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
		<div class="flex min-w-0 items-center gap-3">
			<a href="/admin/articulos" class="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white" title="Volver">
				<ArrowLeft class="h-5 w-5" />
			</a>
			<div class="min-w-0">
				<p class="truncate font-bold text-zinc-900 dark:text-white">{title || 'Sin título'}</p>
				<p class="text-xs text-zinc-500">
					<span
						class:text-amber-600={status === 'draft'}
						class:text-sky-600={isScheduled}
						class:text-emerald-600={status === 'published' && !isScheduled}
						class="font-semibold">{stateLabel}</span
					>
					· {wordCount} palabras
					{#if dirty}· <span class="text-zinc-400">cambios sin guardar</span>{/if}
				</p>
			</div>
		</div>

		<div class="flex items-center gap-2">
			{#if previewUrl}
				<a href={previewUrl} target="_blank" class="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
					Vista previa <ExternalLink class="h-3.5 w-3.5" />
				</a>
			{/if}
			<button type="submit" form="article-form" disabled={saving} class="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2 text-sm font-bold text-zinc-950 hover:bg-cyan-300 disabled:opacity-60">
				<Save class="h-4 w-4" />
				{saving ? 'Guardando…' : 'Guardar'}
				<kbd class="hidden rounded bg-zinc-950/10 px-1.5 text-[10px] font-medium sm:inline">⌘S</kbd>
			</button>
		</div>
	</div>

	{#if backup}
		<div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-300">
			<span>Hay cambios sin guardar de {new Date(backup.at).toLocaleString('es-CL')} en este navegador.</span>
			<span class="flex gap-2">
				<button type="button" class="font-semibold underline" onclick={restoreBackup}>Recuperar</button>
				<button type="button" class="underline" onclick={discardBackup}>Descartar</button>
			</span>
		</div>
	{/if}

	{#if message}
		<div
			class="rounded-xl border px-4 py-3 text-sm {message.kind === 'ok'
				? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
				: 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300'}"
			role={message.kind === 'error' ? 'alert' : 'status'}
		>
			{message.text}
		</div>
	{/if}

	<form
		id="article-form"
		bind:this={formEl}
		method="POST"
		action="?/save"
		class="grid grid-cols-1 gap-8 xl:grid-cols-12"
		use:enhance={() => {
			saving = true;
			return async ({ result, update }) => {
				saving = false;
				if (result.type === 'success' || result.type === 'redirect') {
					localStorage.removeItem(backupKey);
					savedSnapshot = snapshot;
					message = { kind: 'ok', text: 'Guardado.' };
				} else if (result.type === 'failure') {
					message = { kind: 'error', text: String(result.data?.message ?? 'No se pudo guardar') };
				} else if (result.type === 'error') {
					message = { kind: 'error', text: result.error?.message ?? 'Error inesperado' };
				}
				await update({ reset: false, invalidateAll: result.type !== 'success' });
			};
		}}
	>
		<!-- Hidden fields that mirror non-input state -->
		<input type="hidden" name="content" value={content} />
		<input type="hidden" name="status" value={status} />
		<input type="hidden" name="lang" value={lang} />
		<input type="hidden" name="era" value={era} />
		<input type="hidden" name="theme" value={theme} />
		<input type="hidden" name="publishedAt" value={publishedAtIso} />

		<!-- Writing area -->
		<div class="space-y-4 xl:col-span-9">
			<input
				name="title"
				bind:value={title}
				placeholder="Título del artículo"
				required
				class="w-full border-none bg-transparent p-0 text-3xl font-black tracking-tight text-zinc-900 placeholder:text-zinc-300 focus:outline-none focus:ring-0 dark:text-white dark:placeholder:text-zinc-700 md:text-4xl"
			/>
			<textarea
				name="description"
				bind:value={description}
				rows="2"
				placeholder="Resumen corto: se usa en la portada, en buscadores, redes y como preview text del correo."
				class="w-full resize-none border-none bg-transparent p-0 text-lg text-zinc-600 placeholder:text-zinc-300 focus:outline-none focus:ring-0 dark:text-zinc-300 dark:placeholder:text-zinc-700"
			></textarea>

			<div class="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/60">
				<div class="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-2 py-1.5 dark:border-zinc-800">
					<div class="flex flex-wrap items-center">
						{#each toolbar as tool}
							<button
								type="button"
								title={tool.label}
								aria-label={tool.label}
								onclick={tool.run}
								disabled={view === 'preview'}
								class="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-30 dark:hover:bg-zinc-800 dark:hover:text-white"
							>
								<tool.icon class="h-4 w-4" />
							</button>
						{/each}
					</div>
					<div class="flex rounded-lg bg-zinc-100 p-0.5 text-xs font-semibold dark:bg-zinc-800">
						{#each [['write', 'Escribir'], ['split', 'Dividido'], ['preview', 'Vista previa']] as [mode, label]}
							<button
								type="button"
								onclick={() => (view = mode as typeof view)}
								class="rounded-md px-3 py-1.5 {view === mode
									? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white'
									: 'text-zinc-500'}">{label}</button
							>
						{/each}
					</div>
				</div>

				<div class="grid {view === 'split' ? 'lg:grid-cols-2' : 'grid-cols-1'}">
					<div class:hidden={view === 'preview'} class="min-h-[60vh] {view === 'split' ? 'lg:border-r lg:border-zinc-200 lg:dark:border-zinc-800' : ''}">
						<MarkdownEditor
							bind:value={content}
							bind:api={editorApi}
							onUploadImage={uploadImage}
							placeholder="Escribe en Markdown. Pega o arrastra imágenes para subirlas."
						/>
					</div>
					{#if view !== 'write'}
						<div class="prose prose-zinc max-h-[75vh] max-w-none overflow-y-auto p-6 dark:prose-invert prose-headings:font-black prose-a:text-cyan-600 prose-img:rounded-xl prose-pre:bg-zinc-950">
							{#if videoId}
								<div class="not-prose mb-6 aspect-video overflow-hidden rounded-xl bg-black">
									<img src="https://i.ytimg.com/vi/{videoId}/hqdefault.jpg" alt="Video" class="h-full w-full object-cover" />
								</div>
							{/if}
							{@html previewHtml}
						</div>
					{/if}
				</div>
			</div>
			<p class="text-xs text-zinc-400">
				Componentes: <code>&lt;YouTube id="…" /&gt;</code>, <code>&lt;TLDR&gt;…&lt;/TLDR&gt;</code>,
				<code>&lt;Disclaimer&gt;…&lt;/Disclaimer&gt;</code>, <code>&lt;Warning&gt;…&lt;/Warning&gt;</code>
			</p>
		</div>

		<!-- Settings -->
		<aside class="space-y-6 xl:col-span-3">
			<section class="space-y-4 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
				<h3 class="text-sm font-bold text-zinc-900 dark:text-white">Publicación</h3>
				<div class="grid grid-cols-2 gap-1 rounded-xl bg-zinc-100 p-1 text-xs font-semibold dark:bg-zinc-800">
					<button type="button" onclick={() => (status = 'draft')} class="rounded-lg py-2 {status === 'draft' ? 'bg-white text-amber-600 shadow-sm dark:bg-zinc-700' : 'text-zinc-500'}">Borrador</button>
					<button type="button" onclick={() => (status = 'published')} class="rounded-lg py-2 {status === 'published' ? 'bg-white text-emerald-600 shadow-sm dark:bg-zinc-700' : 'text-zinc-500'}">Publicar</button>
				</div>
				<div>
					<label for="publishedAt" class={labelClass}>Fecha de publicación</label>
					<input id="publishedAt" type="datetime-local" bind:value={publishedAtLocal} class={inputClass} />
					<p class="mt-1.5 text-xs text-zinc-500">
						{#if isScheduled}
							Se publicará solo en esa fecha (aparece en el sitio en ~1 minuto).
						{:else}
							Una fecha futura con "Publicar" deja el artículo programado.
						{/if}
					</p>
				</div>
				<div class="grid grid-cols-2 gap-1 rounded-xl bg-zinc-100 p-1 text-xs font-semibold dark:bg-zinc-800">
					<button type="button" onclick={() => (lang = 'es')} class="rounded-lg py-2 {lang === 'es' ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white' : 'text-zinc-500'}">Español</button>
					<button type="button" onclick={() => (lang = 'en')} class="rounded-lg py-2 {lang === 'en' ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white' : 'text-zinc-500'}">English</button>
				</div>
				<label class="flex items-center justify-between text-sm text-zinc-700 dark:text-zinc-300">
					Destacado
					<input type="checkbox" name="featured" bind:checked={featured} class="h-4 w-4 accent-cyan-500" />
				</label>
				{#if previewUrl}
					<button type="button" onclick={copyPreview} class="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-600 hover:border-cyan-500/40 dark:border-zinc-800 dark:text-zinc-300">
						{#if copied}<Check class="h-3.5 w-3.5" /> Copiado{:else}<Copy class="h-3.5 w-3.5" /> Copiar enlace de vista previa{/if}
					</button>
				{/if}
			</section>

			<section class="space-y-3 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
				<h3 class="text-sm font-bold text-zinc-900 dark:text-white">Video</h3>
				<input name="youtubeUrl" bind:value={youtubeUrl} placeholder="https://youtube.com/watch?v=…" class={inputClass} />
				{#if videoId}
					<img src="https://i.ytimg.com/vi/{videoId}/mqdefault.jpg" alt="Miniatura del video" class="w-full rounded-lg" />
					<p class="text-xs text-zinc-500">Aparece arriba del artículo y en la portada como "Video de la semana".</p>
				{:else if youtubeUrl}
					<p class="text-xs text-red-600">No reconozco ese enlace de YouTube.</p>
				{/if}
				<input name="shortUrl" bind:value={shortUrl} placeholder="Short: https://youtube.com/shorts/…" aria-label="YouTube Short" class={inputClass} />
				<p class="text-xs text-zinc-500">El Short aparece al final del artículo y en /links.</p>
			</section>

			<section class="space-y-3 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
				<h3 class="text-sm font-bold text-zinc-900 dark:text-white">Portada</h3>
				<input name="banner" bind:value={banner} placeholder="https://res.cloudinary.com/…" class={inputClass} />
				<button type="button" onclick={uploadCover} disabled={uploadingCover} class="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 px-3 py-2 text-xs font-semibold text-zinc-600 hover:border-cyan-500 dark:border-zinc-700 dark:text-zinc-300">
					<Upload class="h-3.5 w-3.5" /> {uploadingCover ? 'Subiendo…' : 'Subir imagen'}
				</button>
				{#if banner}
					<img src={banner} alt="Portada" class="aspect-video w-full rounded-lg object-cover" />
				{/if}
				<input name="bannerCredit" bind:value={bannerCredit} placeholder="Crédito: Jane Doe en Unsplash" aria-label="Crédito de la foto" class={inputClass} />
				<input name="bannerCreditUrl" bind:value={bannerCreditUrl} placeholder="Enlace del crédito: https://unsplash.com/photos/…" aria-label="Enlace del crédito" class={inputClass} />
				<p class="text-xs text-zinc-500">Se muestra bajo la portada. Las fotos de Unsplash piden crédito al autor.</p>
			</section>

			<section class="space-y-3 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
				<h3 class="text-sm font-bold text-zinc-900 dark:text-white">URL y metadatos</h3>
				<div>
					<label for="slug" class={labelClass}>Slug</label>
					<input id="slug" name="slug" bind:value={slug} oninput={() => (slugTouched = true)} required class="{inputClass} font-mono text-xs" />
					<p class="mt-1 text-xs text-zinc-400">/blog/{slug || '…'} · no lo cambies después de publicar.</p>
				</div>
				<div>
					<label for="tags" class={labelClass}>Tags (separados por coma)</label>
					<input id="tags" name="tags" bind:value={tags} placeholder="AI-native, TypeScript" class={inputClass} />
				</div>
				<div>
					<label for="theme" class={labelClass}>Tema</label>
					<select id="theme" bind:value={theme} class={inputClass}>
						<option value="">Sin tema</option>
						{#each THEMES as t}
							<option value={t.slug}>{t.title}</option>
						{/each}
					</select>
				</div>
				<div class="grid grid-cols-[1fr_5rem] gap-2">
					<div>
						<label for="series" class={labelClass}>Serie</label>
						<input id="series" name="series" bind:value={series} placeholder="Ley 21.719" class={inputClass} />
					</div>
					<div>
						<label for="seriesPart" class={labelClass}>Parte</label>
						<input id="seriesPart" name="seriesPart" type="number" min="1" bind:value={seriesPart} disabled={!series} class={inputClass} />
					</div>
				</div>
				<div>
					<label for="era" class={labelClass}>Sección</label>
					<select id="era" bind:value={era} class={inputClass}>
						<option value="actual">Actual (/blog)</option>
						<option value="archivo">Archivo (/blog/archivo)</option>
					</select>
				</div>
				<div>
					<label for="translationId" class={labelClass}>ID de traducción</label>
					<input id="translationId" name="translationId" bind:value={translationId} placeholder="Mismo ID en ambas versiones" class="{inputClass} font-mono text-xs" />
				</div>
			</section>
		</aside>
	</form>

	{#if !isNew}
		<div class="grid gap-6 border-t border-zinc-200 pt-6 dark:border-zinc-800 md:grid-cols-2 xl:w-9/12">
			<form
				method="POST"
				action="?/kitDraft"
				class="space-y-2"
				use:enhance={() => {
					return async ({ result, update }) => {
						if (result.type === 'failure') message = { kind: 'error', text: String(result.data?.message) };
						if (result.type === 'success')
							message = { kind: 'ok', text: 'Borrador creado en Kit. Revísalo y envíalo desde Kit.' };
						await update({ reset: false });
					};
				}}
			>
				<h3 class="text-sm font-bold text-zinc-900 dark:text-white">Newsletter</h3>
				<p class="text-xs text-zinc-500">
					Crea un borrador en Kit con el contenido guardado, el video y un enlace al artículo. No se envía nada.
				</p>
				<button type="submit" disabled={!kitConfigured || dirty} class="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 hover:border-cyan-500/40 disabled:opacity-50 dark:border-zinc-800 dark:text-zinc-200">
					<Mail class="h-4 w-4" />
					{article.kitBroadcastId ? 'Crear otro borrador en Kit' : 'Crear borrador en Kit'}
				</button>
				{#if !kitConfigured}<p class="text-xs text-zinc-400">Configura KIT_API_KEY para activarlo.</p>{/if}
				{#if dirty}<p class="text-xs text-zinc-400">Guarda primero los cambios.</p>{/if}
			</form>

			<form
				method="POST"
				action="?/delete"
				class="space-y-2 md:text-right"
				use:enhance={({ cancel }) => {
					if (!confirm('¿Eliminar este artículo? No se puede deshacer.')) cancel();
				}}
			>
				<h3 class="text-sm font-bold text-zinc-900 dark:text-white">Zona peligrosa</h3>
				<button type="submit" class="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-500/10">
					<Trash2 class="h-4 w-4" /> Eliminar artículo
				</button>
			</form>
		</div>
	{/if}
</div>
