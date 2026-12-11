import { useState } from 'react'

import type { DailyForecast as DailyForecastDay } from '../types/dailyForecast'
import type { WeatherCondition } from '../types/weatherCondition'

import WeatherIcon from './WeatherIcon'
import WeekNavigation from './WeekNavigation'

interface DailySliderProps {
  forecast: DailyForecastDay[]
}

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

function formatTemperature(value: number) {
  const rounded = Math.round(value)

  return rounded > 0 ? `+${rounded}°` : `${rounded}°`
}

function DailySlider({ forecast }: DailySliderProps) {
  const [weekIndex, setWeekIndex] = useState(0)

  const weeks = [
    forecast.slice(0, 7),
    forecast.slice(7, 14),
  ]

  const currentWeek = weeks[weekIndex] ?? []

  if (forecast.length === 0) {
    return null
  }

  function changeWeek(direction: number) {
    setWeekIndex((current) => {
      return Math.max(0, Math.min(weeks.length - 1, current + direction))
    })
  }

  return (
    <section className="mt-6 hidden lg:block">
      {/* Кнопки переключения и семь карточек прогноза. */}
      <div className="grid grid-cols-[32px_minmax(0,1fr)_32px] items-center gap-3">
        <WeekNavigation
          direction="previous"
          disabled={weekIndex === 0}
          onClick={() => changeWeek(-1)}
        />

        {/* Сетка из семи одинаковых по ширине карточек. */}
        <div className="grid min-w-0 grid-cols-7 gap-3">
          {currentWeek.map((day, index) => {
            const isToday = weekIndex === 0 && index === 0

            return (
              <article
                key={day.date}
                className={`
                  flex min-w-0 flex-col items-center justify-between
                  gap-5 rounded-2xl border
px-3 py-4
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
                <div className="flex w-full min-w-0 flex-col items-center gap-1">
                  <WeatherIcon
                    condition={day.condition}
                    isDay={true}
                    size={44}
                  />

                  <p
                    className={`
                      text-center text-sm font-semibold
                      ${isToday ? 'text-[#EBCB82]' : 'text-white'}
                    `}
                  >
                    {isToday ? 'Сегодня' : formatWeekday(day.date)}
                  </p>

                  <p className="text-center text-xs leading-4 text-slate-400">
                    {conditionLabels[day.condition]}
                  </p>
                </div>

                {/* Температуры. */}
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

        <WeekNavigation
          direction="next"
          disabled={weekIndex === weeks.length - 1}
          onClick={() => changeWeek(1)}
        />
      </div>
    </section>
  )
}

export default DailySlider
