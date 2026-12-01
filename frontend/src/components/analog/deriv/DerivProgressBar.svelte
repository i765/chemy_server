<script>
	let { value = 0 } = $props()

	const min = -12
	const max = 12

	let percentage = $derived(
		max - min === 0 ? 0 : ((value - min) / (max - min)) * 100,
	)
</script>

<div class="progress-bar-container">
	<div class="center-marker"></div>
	<div class="progress-bar-fill" style="width: {percentage}%"></div>
</div>

<style>
	.center-marker {
		position: absolute;
		left: 50%;
		top: 0;
		bottom: 0;
		width: 2px;
		background-color: #000000;
		transform: translateX(-50%);
		z-index: 2;
	}
	.progress-bar-container {
		margin: 8px 0;
		position: absolute;
		inset: 0;
		overflow: hidden;
		border-radius: 3px;
		border: 1px solid var(--bar-normal);
	}

	.progress-bar-fill {
		height: 100%;
		background-color: var(--bar-normal);
	}
</style>
