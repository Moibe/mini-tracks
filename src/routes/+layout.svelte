<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/state';
	import SettingsPanel from '$lib/components/SettingsPanel.svelte';

	let { children } = $props();

	const tabs = [
		{ href: '/', label: 'Trenes' },
		{ href: '/liquid', label: 'Líquido' },
		{ href: '/electricity', label: 'Electricidad' },
		{ href: '/movilidad', label: 'Movilidad' },
		{ href: '/money', label: 'Dinero' }
	];

	const isActive = (href: string) =>
		href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav class="tabs">
	{#each tabs as tab}
		<a
			href={tab.href}
			class:active={isActive(tab.href)}
			data-sveltekit-preload-data="hover"
		>
			{tab.label}
		</a>
	{/each}
</nav>

<SettingsPanel />

{@render children()}

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
		height: 100%;
		overflow: hidden;
		font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
	}

	.tabs {
		position: fixed;
		top: 18px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 10;
		display: flex;
		gap: 2px;
		padding: 4px;
		background: rgba(255, 255, 255, 0.78);
		backdrop-filter: blur(14px) saturate(160%);
		-webkit-backdrop-filter: blur(14px) saturate(160%);
		border-radius: 999px;
		box-shadow:
			0 2px 24px rgba(20, 16, 12, 0.1),
			0 0 0 1px rgba(255, 255, 255, 0.5) inset;
	}

	.tabs a {
		padding: 8px 18px;
		border-radius: 999px;
		font-size: 13px;
		font-weight: 500;
		letter-spacing: 0.01em;
		color: #5a5550;
		text-decoration: none;
		transition: background 0.18s ease, color 0.18s ease;
		white-space: nowrap;
	}

	.tabs a:hover {
		color: #1a1612;
	}

	.tabs a.active {
		background: #1a1612;
		color: #f5f1ea;
	}
</style>
