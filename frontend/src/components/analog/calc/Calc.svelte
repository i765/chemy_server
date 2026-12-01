<script>
	import AnalogItem from '../AnalogItem.svelte'
	import { core } from '../../../core.svelte'
	import { config } from '../../../config.svelte'
</script>

<div class="div-table">
	{#each config.calc as item}
		<AnalogItem
			{item}
			value={core.calc[item.id]}
			status={core.calcAlarms[item.id]}
		/>
	{/each}
</div>

<style>
	.div-table {
		display: grid;
		grid-template-columns: 106px 94px 125px 1fr;
		width: 100%;
	}
</style>
