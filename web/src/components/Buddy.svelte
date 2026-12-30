<script lang="ts">
	// "llaves", the character of the Shorts (content-video, templates/character.html), redrawn as inline SVG.
	// At most one per screen, and only where it reacts to something or stands for an agent.
	type Mood = 'hola' | 'duda' | 'ok';
	let { mood = 'hola', class: className = '' }: { mood?: Mood; class?: string } = $props();

	const FACES: Record<Mood, { mouth: string; left: number; right: number }> = {
		hola: { mouth: 'M-30 0 q30 30 60 0', left: 1, right: 1 },
		duda: { mouth: 'M-28 14 L28 2', left: 0.6, right: 1.15 },
		ok: { mouth: 'M-36 -4 q36 48 72 0', left: 1, right: 1 }
	};
	const face = $derived(FACES[mood]);
</script>

<svg viewBox="20 88 440 348" class="buddy {className}" data-mood={mood} aria-hidden="true">
	<g class="braces">
		<path class="left" d="M135 110 q-55 0 -55 55 v55 q0 42 -42 42 q42 0 42 42 v55 q0 55 55 55" />
		<path class="right" d="M345 110 q55 0 55 55 v55 q0 42 42 42 q-42 0 -42 42 v55 q0 55 -55 55" />
	</g>
	<g class="face">
		<ellipse cx="196" cy="235" rx={16 * face.left} ry={24 * face.left} />
		<ellipse cx="284" cy="235" rx={16 * face.right} ry={24 * face.right} />
		<path transform="translate(240 291)" d={face.mouth} />
	</g>
</svg>

<style>
	.braces path {
		fill: none;
		stroke: #06b6d4;
		stroke-width: 28;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform 400ms var(--ease-out);
	}
	:global(.dark) .braces path {
		stroke: #22d3ee;
	}
	.face ellipse {
		fill: currentColor;
	}
	.face path {
		fill: none;
		stroke: currentColor;
		stroke-width: 12;
		stroke-linecap: round;
	}
	/* Its only motion answers the person: a hop when the signup works. */
	@media (prefers-reduced-motion: no-preference) {
		[data-mood='ok'] {
			animation: hop 500ms var(--ease-out) 2;
		}
	}
	[data-mood='ok'] .left {
		transform: translateX(-12px);
	}
	[data-mood='ok'] .right {
		transform: translateX(12px);
	}
	[data-mood='duda'] .left {
		transform: translateX(14px);
	}
	[data-mood='duda'] .right {
		transform: translateX(-14px);
	}
	@keyframes hop {
		40% {
			transform: translateY(-14%);
		}
	}
</style>
