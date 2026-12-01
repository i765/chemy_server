class Config {
	linear = $state([])
	calc = $state([])
	deriv = $state([])
	discrete = $state([])
	isReady = $state(false)
	error = $state(null)

	async fetchNow() {
		try {
			const response = await fetch('http://127.0.0.1:9765/config')
			if (response.ok) {
				const data = await response.json()
				this.linear = data.linear
				this.calc = data.calc
				this.deriv = data.deriv
				this.discrete = data.discrete
				this.error = null
			}
		} catch (err) {
			this.error = err
		} finally {
			if (this.error === null) {
				this.isReady = true
				console.log('Конфигурация загружена.')
			}
		}
	}

}

export const config = new Config()
