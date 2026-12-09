import { useEffect, useRef, useState } from 'react'
import type { DailyForecast as DailyForecastDay } from '../types/dailyForecast'
import type { WeatherCondition } from '../types/weatherCondition'
import WeatherIcon from './WeatherIcon'

interface DailySliderProps {
  forecast: DailyForecastDay[]
}

// Краткие описания погодных условий.
const conditionLabels: Record<WeatherCondition, string> = {
  clear: 'Ясно',
  'partly-cloudy': 'Переменная облачность',
  cloudy: 'Пасмурно',
  fog: 'Туман',
  drizzle: 'Морось',
  rain: 'Дождь',
  'heavy-rain': 'Сильный дождь',
  snow: 'Снег',
  'heavy-snow': 'Сильный снег',
  sleet: 'Мокрый снег',
  thunderstorm: 'Гроза',
  unknown: 'Нет данных',
}

// Получаем название дня недели.
function formatWeekday(date: string) {
  const [year, month, day] = date.split('-').map(Number)

  if (!year || !month || !day) {
    return 'Нет данных'
  }

  const parsedDate = new Date(Date.UTC(year, month - 1, day))

  const weekday = new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    timeZone: 'UTC',
  }).format(parsedDate)

  return weekday.charAt(0).toLocaleUpperCase('ru-RU') + weekday.slice(1)
}

// Форматируем температуру.
function formatTemperature(value: number) {
  const rounded = Math.round(value)

  return rounded > 0 ? `+${rounded}°` : `${rounded}°`
}

function DailySlider({ forecast }: DailySliderProps) {
  const [weekIndex, setWeekIndex] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Разделяем прогноз на две недели по семь дней.
  const weeks = [
    forecast.slice(0, 7),
    forecast.slice(7, 14),
  ]

  const currentWeek = weeks[weekIndex] ?? []

  // При переключении недели возвращаем карусель в начало.
  useEffect(() => {
    scrollRef.current?.scrollTo({
      left: 0,
      behavior: 'smooth',
    })
  }, [weekIndex])

  function changeWeek(direction: number) {
    setWeekIndex((current) => {
      return Math.max(0, Math.min(weeks.length - 1, current + direction))
    })
  }

  if (forecast.length === 0) {
    return null
  }

  return (
    <section className="mt-6">
      <div className="flex items-center gap-2">
        {/* Кнопка предыдущей недели. */}
        <button
          type="button"
          onClick={() => changeWeek(-1)}
          disabled={weekIndex === 0}
          aria-label="Предыдущая неделя"
          className="
            flex size-8 shrink-0 items-center justify-center
            rounded-full border border-white/10
            bg-white/[0.05] text-slate-300
            transition-all duration-200
            hover:border-[#EBCB82]/50
            hover:bg-white/10 hover:text-[#EBCB82]
            active:scale-95
            disabled:cursor-not-allowed disabled:opacity-30
            disabled:hover:border-white/10 disabled:hover:text-slate-300
          "
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        {/* Карточки выбранной недели. */}
        <div
          ref={scrollRef}
          className="
            flex min-w-0 flex-1 snap-x snap-mandatory gap-3
            overflow-x-auto scroll-smooth
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
          aria-label="Прогноз погоды"
        >
          {currentWeek.map((day, index) => {
            const isToday = weekIndex === 0 && index === 0

            return (
              <article
                key={day.date}
                className={`
                  flex w-[190px] shrink-0 snap-start
                  flex-col items-center justify-between
                  gap-5 rounded-2xl border
                  px-3 py-5
                  transition-all duration-200
                  ${isToday
                    ? `
                        border-[#EBCB82]/70
                        bg-[#EBCB82]/[0.07]
                        shadow-[0_0_12px_rgba(235,203,130,0.22),inset_0_0_12px_rgba(235,203,130,0.04)]
                      `
                    : `
                        border-white/10
                        bg-white/[0.04]
                        hover:bg-white/[0.07]
                      `
                  }
                `}
              >
                {/* Иконка и описание погоды. */}
                <div className="flex w-full items-center justify-center gap-2">
                  <WeatherIcon
                    condition={day.condition}
                    isDay={true}
                    size={56}
                  />

                  <div className="min-w-0 flex-1">
                    <p
                      className={`
                        text-sm font-semibold
                        ${isToday ? 'text-[#EBCB82]' : 'text-white'}
                      `}
                    >
                      {isToday ? 'Сегодня' : formatWeekday(day.date)}
                    </p>

                    <p className="mt-1 text-xs leading-4 text-slate-400">
                      {conditionLabels[day.condition]}
                    </p>
                  </div>
                </div>

                {/* Максимальная и минимальная температуры. */}
                <div className="flex items-center justify-center gap-3">
                  <p className="text-2xl font-bold tracking-tight text-white">
                    {formatTemperature(day.temperatureMax)}
                  </p>

                  <p className="text-lg font-normal text-slate-500">
                    {formatTemperature(day.temperatureMin)}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        {/* Кнопка следующей недели. */}
        <button
          type="button"
          onClick={() => changeWeek(1)}
          disabled={weekIndex === weeks.length - 1}
          aria-label="Следующая неделя"
          className="
            flex size-8 shrink-0 items-center justify-center
            rounded-full border border-white/10
            bg-white/[0.05] text-slate-300
            transition-all duration-200
            hover:border-[#EBCB82]/50
            hover:bg-white/10 hover:text-[#EBCB82]
            active:scale-95
            disabled:cursor-not-allowed disabled:opacity-30
            disabled:hover:border-white/10 disabled:hover:text-slate-300
          "
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  )
}

export default DailySlider
