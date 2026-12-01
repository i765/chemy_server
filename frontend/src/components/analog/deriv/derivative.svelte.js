export class SensorDerivative {
		value = $state(null) // Текущее сырое значение
		derivative = $state(0) // Итоговая сглаженная производная (ед./сек)

		#prevFiltered = null
		#prevTime = null
		#alpha // Коэффициент сглаживания (0..1)

		/**
		 * @param {number} smoothing - от 0.1 (сильное сглаживание) до 1.0 (без фильтрации)
		 */
		constructor(smoothing = 0.3) {
			this.#alpha = smoothing
		}

		/**
		 * Вызывать при каждом новом значении с датчика
		 * @param {number} newValue - показание датчика
		 * @param {number} [timestamp=Date.now()] - метка времени в мс (опционально)
		 */
		update(newValue, timestamp = Date.now()) {
			this.value = newValue

			// Первый замер: инициализируем базовую точку
			if (this.#prevTime === null) {
				this.#prevFiltered = newValue
				this.#prevTime = timestamp
				this.derivative = 0
				return this.derivative
			}

			const dt = (timestamp - this.#prevTime) / 1000 // Переводим мс в секунды
			if (dt <= 0) return this.derivative

			// 1. Сглаживаем входной сигнал (EMA), чтобы убрать шум датчика
			const filtered =
				this.#alpha * newValue + (1 - this.#alpha) * this.#prevFiltered

			// 2. Вычисляем производную (скорость изменения в секунду)
			this.derivative = (filtered - this.#prevFiltered) / dt

			// Сохраняем состояние для следующего шага
			this.#prevFiltered = filtered
			this.#prevTime = timestamp

			return this.derivative
		}

		reset() {
			this.value = null
			this.derivative = 0
			this.#prevFiltered = null
			this.#prevTime = null
		}
	}