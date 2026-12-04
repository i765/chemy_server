<script>
	let { value = 0 } = $props()

	const min = -50
	const max = 50

	let percentageLeft = $derived(
		Math.max(0, Math.min(100, ((0 - value) / (0 - min)) * 50)),
	)

	let percentageRight = $derived(Math.max(0, Math.min(100, (value / max) * 50)))

	let isExtreme = $derived(value <= min || value >= max)
</script>

<div class="progress-bar-container">
	<div class="center-marker"
	class:extreme={isExtreme}></div>

	<div
		class="progress-bar-fill-left"
		class:extreme={isExtreme}
		style="width: {percentageLeft / 2}%"
	></div>

	<div
		class="progress-bar-fill-right"
		class:extreme={isExtreme}
		style="width: {percentageRight / 2}%"
	></div>
</div>

<style>
	.center-marker {
		position: absolute;
		left: 50%;
		top: 0;
		bottom: 0;
		width: 2px;
		background-color: var(--bar-normal);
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

	.progress-bar-fill-right,
	.progress-bar-fill-left {
		position: absolute;
		height: 100%;
		background-color: var(--bar-normal);
	}

	.progress-bar-fill-right {
		left: 50%;
	}

	.progress-bar-fill-left {
		right: 50%;
	}

	.extreme {
		background-color: var(--bar-alarm)
	}
</style>
