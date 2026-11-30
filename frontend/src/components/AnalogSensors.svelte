<script>
	import AnalogSensorItem from './AnalogSensorItem.svelte'
	import { core } from '../core.svelte'
	import { config } from '../config.svelte'
</script>

<div class="div-table">
	{#each config.analog as item}
		<AnalogSensorItem
			{item}
			value={core.analog[item.id]}
			status={core.alarms[item.id]}
		/>
	{/each}
</div>

<style>
	.div-table {
		display: grid;
		grid-template-columns: 112px 112px 132px 1fr;
		width: 100%;
	}
</style>
