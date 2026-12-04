export class SensorDerivative {
    /** Текущее сырое значение датчика (может быть ≠ 0 при старте) */
    value = $state(null)
    /** Скорость изменения в единицах/сек */
    derivative = $state(0)
    /** Признак, что накопилось достаточно данных для производной */
    ready = $state(false)

    #prevValue = null
    #prevTime = null
    #alpha
    /** Минимальный интервал, сек — отсечка дребезга/дублей */
    #minDt

    /**
     * @param {object} [opts]
     * @param {number} [opts.smoothing=1] - 1 = без сглаживания выхода, <1 = EMA на производную
     * @param {number} [opts.minDt=0.5] - сек, игнорировать замеры чаще этого
     */
    constructor({ smoothing = 1, minDt = 0.5 } = {}) {
        this.#alpha = Math.min(1, Math.max(0.001, smoothing))
        this.#minDt = minDt
    }

    /**
     * @param {number} newValue - показание датчика (любое, не обязательно от 0)
     * @param {number} [timestamp=performance.now()] - метка времени в мс
     */
    update(newValue, timestamp = performance.now()) {
        this.value = newValue

        // Первый замер: запоминаем как базовую точку, производная ещё не определена
        if (this.#prevTime === null) {
            this.#prevValue = newValue
            this.#prevTime = timestamp
            this.derivative = 0
            this.ready = false
            return this.derivative
        }

        const dt = (timestamp - this.#prevTime) / 1000 // мс → сек
        if (dt < this.#minDt) return this.derivative // слишком частый/дубль — пропускаем

        // Сырая производная — при 1 Гц EMA на входе не нужна
        const rawDeriv = (newValue - this.#prevValue) / dt

        // Опциональное сглаживание выхода (по умолчанию alpha=1 → без изменений)
        if (this.#alpha < 1) {
            this.derivative =
                this.#alpha * rawDeriv + (1 - this.#alpha) * this.derivative
        } else {
            this.derivative = rawDeriv
        }

        this.#prevValue = newValue
        this.#prevTime = timestamp
        this.ready = true

        return this.derivative
    }

    reset() {
        this.value = null
        this.derivative = 0
        this.ready = false
        this.#prevValue = null
        this.#prevTime = null
    }
}