<script>
	import DerivProgressBar from './DerivProgressBar.svelte'
	import { SensorDerivative } from './derivative.svelte';
	

	let { item = {}, value = 0, status = 0 } = $props()

	const sensor = new SensorDerivative(0.8);

	$effect(() => {
    if (value !== undefined) {
      sensor.update(value);
    }
  });

	let selected = $state(false)
</script>

<div class="grid-row" class:selected onclick={() => (selected = !selected)}>
	<div class="div-cell name">{item.name}</div>
	<div class="div-cell bar"><DerivProgressBar value={sensor.derivative} /></div>
	<div class="div-cell value">
		{sensor.derivative.toFixed(2)} 
		{item.unit}/с
	</div>
	<div class="div-cell desc">
			{item.desc} ({item.min} - {item.max}
			{item.unit})
	</div>
</div>

<style>
	.grid-row {
		display: grid;
		grid-column: 1 / -1; /* Растягиваем строку на все 4 колонки */
		grid-template-columns: subgrid; /* Наследуем размеры колонок от .grid-table */
		border-radius: 6px;
		cursor: pointer;
		margin-bottom: 1px;
		user-select: none;
		height: 30px;
		white-space: nowrap;
		align-items: center;
		margin-right: 6px;
		padding-right: 12px;
	}
	.grid-row:not(.selected):hover {
		background-color: var(--analog-item-hover-bg);
	}
	.selected {
		background-color: var(--analog-item-selected-bg);
	}
	.div-cell {
		overflow: hidden;
		
	}
	.name {
		font-weight: 400;
		padding-left: 8px;
	}
	.bar {
		position: relative;
		align-self: stretch;
	}
	.value {
		padding-left: 16px;
		font-weight: 500;
	}
	.desc {
		font-weight: 300;
		text-overflow: ellipsis;
	}

</style>
