import { config } from './config.svelte'

export const ALARM_LEVEL = {
	NORMAL: 0, // Норма
	WARNING: 1, // Внимание
	ALARM: 2, // Тревога
}

class Core {
	frame = $state([]) // не обработанные данные с УСО (аналоговые и дискретные)
	linear = $state([]) // Линейные
	linearAlarms = $state([]) // Сигналы превышений (Линейные)
	calc = $state([]) // Вычисляемые
	calcAlarms = $state([]) // Сигналы превышений (Вычисляемые)
	deriv = $state([]) // Вычисляемые
	derivAlarms = $state([]) // Сигналы превышений (Вычисляемые)
	isReady = $state(false) // Данные готовы
	error = $state(null)

	async fetchNow() {
		try {
			const response = await fetch('http://127.0.0.1:9765/frame')
			if (response.ok) {
				this.frame = await response.json()
				this.error = null
			}
		} catch (err) {
			this.error = err
			this.isReady = false
		} finally {
			if (this.error == null) {
				if (config.isReady) {
					this.processLinear() // Если конфигурация готова, отправляем данные на обработку
					this.isReady = true
				} else {
					config.fetchNow() // Если нет, делаем запрос конфигурации
				}
			}
		}
	}

	startPolling(intervalMs = 1000) {
		// Запускаем интервал только если он еще не работает
		if (!this.timerId) {
			this.fetchNow() // Первый запрос делаем сразу без задержки
			this.timerId = setInterval(() => {
				this.fetchNow()
			}, intervalMs)
		}
	}

	// обработка аналога
	processLinear() {
		for (let i = 0; i < config.linear.length; i++) {
			const address = config.linear[i].address + 1 // Смещение индексов каналов
			const value = linearConvertAC(
				this.frame.analogValues[address], // Адресация
				config.linear[i].min,
				config.linear[i].max,
				config.linear[i].factor,
				config.linear[i].offset,
			)
			this.linearAlarms[i] = alarmsChecker(
				value,
				config.linear[i].red_h ?? null,
				config.linear[i].yel_h ?? null,
				config.linear[i].yel_l ?? null,
				config.linear[i].red_l ?? null,
			)
			this.linear[i] = value
		}
		this.processCalc() // Считаем вычисляемые
	}
	processCalc() { 
		for (let i = 0; i < config.calc.length; i++) {
			const address = config.calc[i].linear
			const factor = config.calc[i].factor
			const offset = config.calc[i].offset
			const value = (this.linear[address] * factor) + offset
			const round = roundFromRange(config.calc[i].min * factor, config.calc[i].max * factor)
			this.calc[i] = roundWithPrecision(value, round)
			this.calcAlarms[i] = alarmsChecker(
				value,
				config.calc[i].red_h ?? null,
				config.calc[i].yel_h ?? null,
				config.calc[i].yel_l ?? null,
				config.calc[i].red_l ?? null,
			)
		}
	}
}

// преобразование сигнала АЦП в диапазон шкалы измеряемого канала
function linearConvertAC(value = 0, min = 0, max = 1, factor = 1, offset = 0) {
	const dacMax = 1023
	// Зажимаем сырое значение АЦП в допустимых пределах
	const clampedValue = Math.min(Math.max(value, 0), dacMax)
	// Считаем по единой формуле (offset и factor сработают и на краях)
	const converted =
		(min + ((max - min) * clampedValue) / dacMax + offset) * factor
	// Точность считаем с учетом масштаба (factor)
	const round = roundFromRange(min * factor, max * factor)
	return roundWithPrecision(converted, round)
}

// определение количества знаков после запятой
function roundFromRange(min = 0, max = 0) {
	let round = 2
	let range = max - min
	if (range >= 1000) {
		round = 0
	} else if (range >= 100) {
		round = 1
	}
	return round
}

// корректное округление до заданного количества знаков
function roundWithPrecision(num, precision) {
	var multiplier = Math.pow(10, precision)
	return Math.round(num * multiplier) / multiplier
}

function alarmsChecker(
	value = 0,
	red_h = null,
	yel_h = null,
	yel_l = null,
	red_l = null,
) {
	// 1. Сначала проверяем критические пороги (Красный - 2), так как у аварии высший приоритет
	if (
		(red_h !== null && value >= red_h) ||
		(red_l !== null && value <= red_l)
	) {
		return ALARM_LEVEL.ALARM
	}

	// 2. Затем проверяем предупредительные пороги (Желтый - 1)
	if (
		(yel_h !== null && value >= yel_h) ||
		(yel_l !== null && value <= yel_l)
	) {
		return ALARM_LEVEL.WARNING
	}

	// 3. Если ни один из порогов не нарушен, возвращаем норму (0)
	return ALARM_LEVEL.NORMAL
}

export const core = new Core()
