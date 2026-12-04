<script>
	let {
		item = {},
		warning = false,
		alarm = false,
		value = 0,
		status = 0,
	} = $props()

	let min = $derived(item.min)
	let max = $derived(item.max)

	let percentage = $derived(
		max - min === 0
			? 0 // Защита от деления на 0
			: Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)),
	)
</script>

<div
	class="progress-bar-container status-{status}"
	title="({item.min} - {item.max} {item.unit})"
>
	<div
		class="progress-bar-fill status-{status}"
		style="width: {percentage}%"
	></div>
</div>

<style>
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

	.progress-bar-container.status-1 {
		border-color: var(--bar-warning);
	}
	.progress-bar-fill.status-1 {
		background-color: var(--bar-warning);
	}
	.progress-bar-container.status-2 {
		border-color: var(--bar-alarm);
	}
	.progress-bar-fill.status-2 {
		background-color: var(--bar-alarm);
	}
</style>
