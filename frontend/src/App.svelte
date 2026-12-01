<script>
	import SideBar from './components/SideBar.svelte'
	import Linear from './components/analog/linear/Linear.svelte'
	import Calc from './components/analog/calc/Calc.svelte'
	import Deriv from './components/analog/deriv/Deriv.svelte'
	import DiscreteSensors from './components/discrete/Discrete.svelte'
	import { core } from './core.svelte'
	import { onMount } from 'svelte'
	import Loader from './components/Loader.svelte'

	let hashParams = $state('')

	function parseHash() {
		// Убираем первый символ '#'
		const rawHash = window.location.hash.slice(1)
		// Превращаем строку в удобный объект
		const params = new URLSearchParams(rawHash)
		hashParams = Object.fromEntries(params.entries())
	}

	onMount(() => {
		core.startPolling()
		parseHash()
	})
</script>

<svelte:window onhashchange={parseHash} />

<div class="spa-layout">
	<SideBar {hashParams} />

	<div class="main-content">
		{#if core.isReady}
			{#if hashParams.section === 'linear'}
				<Linear />
			{:else if hashParams.section === 'calc'}
				<Calc />
			{:else if hashParams.section === 'deriv'}
				<Deriv />
			{:else if hashParams.section === 'discrete'}
				<DiscreteSensors />
			{:else}
				<Linear />
			{/if}
		{:else}
			<Loader />
		{/if}
	</div>
</div>

<style>
	.spa-layout {
		display: grid;
		grid-template-columns: 280px 1fr;
		height: 100dvh;
		overflow: hidden;
	}

	.main-content {
		padding: 20px 0;
		overflow-y: auto;
	}
</style>
