<script lang="ts">
	import { settings } from '$lib/stores/settings.svelte';
</script>

<div class="panel">
	<div class="title">Variantes</div>
	<label>
		<input type="checkbox" bind:checked={settings.grid} />
		<span class="row">
			<span class="name">Grid del piso</span>
			<span class="hint">cuadrícula de referencia</span>
		</span>
	</label>
</div>

<style>
	.panel {
		position: fixed;
		bottom: 20px;
		right: 20px;
		z-index: 10;
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 14px 16px;
		min-width: 220px;
		background: rgba(255, 255, 255, 0.78);
		backdrop-filter: blur(14px) saturate(160%);
		-webkit-backdrop-filter: blur(14px) saturate(160%);
		border-radius: 14px;
		box-shadow:
			0 4px 24px rgba(20, 16, 12, 0.1),
			0 0 0 1px rgba(255, 255, 255, 0.5) inset;
		font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
		font-size: 12px;
		color: #1a1612;
	}
	.title {
		font-size: 10px;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #8a847d;
		padding: 0 2px 4px;
		border-bottom: 1px solid rgba(20, 16, 12, 0.08);
	}
	label {
		display: flex;
		align-items: center;
		gap: 12px;
		cursor: pointer;
		user-select: none;
	}
	input[type='checkbox'] {
		appearance: none;
		-webkit-appearance: none;
		width: 32px;
		height: 18px;
		border-radius: 999px;
		background: #d9d4cc;
		position: relative;
		cursor: pointer;
		transition: background 0.18s ease;
		flex-shrink: 0;
		margin: 0;
	}
	input[type='checkbox']::after {
		content: '';
		position: absolute;
		top: 2px;
		left: 2px;
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: #fff;
		transition: transform 0.18s ease;
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
	}
	input[type='checkbox']:checked {
		background: #1a1612;
	}
	input[type='checkbox']:checked::after {
		transform: translateX(14px);
	}
	.row {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}
	.name {
		font-weight: 500;
	}
	.hint {
		font-size: 10px;
		color: #8a847d;
		letter-spacing: 0.01em;
	}
</style>
