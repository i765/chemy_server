<script>
	import DerivItem from './DerivItem.svelte'
	import { core } from '../../../core.svelte'
	import { config } from '../../../config.svelte'

</script>

<div class="div-table">
	{#each config.deriv as item}
		<DerivItem
			item={config.linear[item.linear]}
			value={core.linear[item.linear]}
			status={null}
		/>
	{/each}
</div>

<style>
	.div-table {
		display: grid;
		grid-template-columns: 106px 94px 125px 1fr;
	}
</style>
