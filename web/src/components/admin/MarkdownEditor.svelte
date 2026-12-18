<script lang="ts" module>
	export interface MarkdownEditorApi {
		/** Wraps the selection (or inserts placeholder text) with `before`/`after`. */
		wrap: (before: string, after?: string, placeholder?: string) => void;
		/** Inserts text at the cursor, replacing the selection. */
		insert: (text: string) => void;
		/** Prefixes the current line(s), e.g. "## " or "> ". */
		prefixLines: (prefix: string) => void;
		focus: () => void;
	}
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	import { EditorView, keymap, placeholder as cmPlaceholder } from '@codemirror/view';
	import { EditorState } from '@codemirror/state';
	import { basicSetup } from 'codemirror';
	import { indentWithTab } from '@codemirror/commands';
	import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
	import { languages } from '@codemirror/language-data';

	let {
		value = $bindable(''),
		placeholder = '',
		onUploadImage,
		api = $bindable()
	}: {
		value?: string;
		placeholder?: string;
		/** Uploads a pasted/dropped image and resolves to its public URL. */
		onUploadImage?: (file: File) => Promise<string>;
		api?: MarkdownEditorApi;
	} = $props();

	let host: HTMLDivElement;
	let view: EditorView | undefined;

	function insertAt(from: number, to: number, text: string, cursor = from + text.length) {
		view?.dispatch({ changes: { from, to, insert: text }, selection: { anchor: cursor } });
		view?.focus();
	}

	/** Puts an "uploading" marker at the cursor, then swaps it for the image once uploaded. */
	async function uploadAndInsert(file: File, pos?: number) {
		if (!view || !onUploadImage) return;
		const at = pos ?? view.state.selection.main.head;
		const marker = `![Subiendo ${file.name}…]()`;
		insertAt(at, at, marker);
		let replacement = '';
		try {
			const url = await onUploadImage(file);
			const alt = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
			replacement = `![${alt}](${url})`;
		} catch (e) {
			console.error(e);
			alert(e instanceof Error ? e.message : 'Image upload failed');
		}
		const doc = view.state.doc.toString();
		const index = doc.indexOf(marker);
		if (index >= 0) insertAt(index, index + marker.length, replacement);
	}

	const theme = EditorView.theme({
		'&': { fontSize: '14px', height: '100%', backgroundColor: 'transparent' },
		'.cm-scroller': {
			fontFamily: '"Fira Code", "Anonymous Pro", monospace',
			lineHeight: '1.7',
			padding: '12px 0'
		},
		'.cm-content': { padding: '0 20px', caretColor: '#22d3ee' },
		'.cm-gutters': { display: 'none' },
		'&.cm-focused': { outline: 'none' },
		'.cm-activeLine': { backgroundColor: 'rgba(34, 211, 238, 0.05)' },
		'.cm-selectionBackground, &.cm-focused .cm-selectionBackground': {
			backgroundColor: 'rgba(34, 211, 238, 0.25) !important'
		}
	});

	onMount(() => {
		view = new EditorView({
			parent: host,
			state: EditorState.create({
				doc: value,
				extensions: [
					basicSetup,
					keymap.of([indentWithTab]),
					markdown({ base: markdownLanguage, codeLanguages: languages }),
					EditorView.lineWrapping,
					cmPlaceholder(placeholder),
					theme,
					EditorView.updateListener.of((update) => {
						if (update.docChanged) value = update.state.doc.toString();
					}),
					EditorView.domEventHandlers({
						paste(event) {
							const file = Array.from(event.clipboardData?.files ?? []).find((f) => f.type.startsWith('image/'));
							if (!file) return false;
							event.preventDefault();
							uploadAndInsert(file);
							return true;
						},
						drop(event, v) {
							const files = Array.from(event.dataTransfer?.files ?? []).filter((f) => f.type.startsWith('image/'));
							if (!files.length) return false;
							event.preventDefault();
							const pos = v.posAtCoords({ x: event.clientX, y: event.clientY }) ?? undefined;
							files.forEach((f) => uploadAndInsert(f, pos));
							return true;
						}
					})
				]
			})
		});

		api = {
			wrap(before, after = before, placeholderText = 'texto') {
				if (!view) return;
				const { from, to } = view.state.selection.main;
				const selected = view.state.sliceDoc(from, to) || placeholderText;
				view.dispatch({
					changes: { from, to, insert: before + selected + after },
					selection: { anchor: from + before.length, head: from + before.length + selected.length }
				});
				view.focus();
			},
			insert(text) {
				if (!view) return;
				const { from, to } = view.state.selection.main;
				insertAt(from, to, text);
			},
			prefixLines(prefix) {
				if (!view) return;
				const { from, to } = view.state.selection.main;
				const changes = [];
				for (let pos = from; pos <= to; ) {
					const line = view.state.doc.lineAt(pos);
					changes.push({ from: line.from, insert: prefix });
					pos = line.to + 1;
				}
				view.dispatch({ changes });
				view.focus();
			},
			focus() {
				view?.focus();
			}
		};

		return () => view?.destroy();
	});

	// Keep the editor in sync if the value changes from outside (e.g. restoring a local backup).
	$effect(() => {
		const next = value;
		if (view && next !== view.state.doc.toString()) {
			view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: next } });
		}
	});
</script>

<div bind:this={host} class="h-full min-h-[60vh] text-zinc-900 dark:text-zinc-100"></div>
