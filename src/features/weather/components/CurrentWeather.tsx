
import { useState } from 'react'
import type { WeatherData } from '../types/weatherData'
import type { WeatherCondition } from '../types/weatherCondition'
import WeatherIcon from './WeatherIcon'

interface CurrentWeatherProps {
  weather: WeatherData
}

// Общий фон для городов без собственного изображения.
const defaultBackground = '/images/weather/default-background.jpg'

// Индивидуальные изображения отдельных городов.
const cityBackgrounds: Record<string, string> = {
  'москва|россия': '/images/weather/cities/moscow.jpg',
  'нерехта|россия': '/images/weather/cities/nerehta.jpg',
  // 'москва|россия': '/images/weather/cities/moscow.jpg',
  // 'london|united kingdom': '/images/weather/cities/london.jpg',
}

const conditionLabels: Record<WeatherCondition, string> = {
  clear: 'Ясно',
  'partly-cloudy': 'Переменная облачность',
  cloudy: 'Облачно',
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

// Формируем ключ города из названия и страны.
function getCityKey(name: string, country: string) {
  return `${name.trim().toLocaleLowerCase()}|${country.trim().toLocaleLowerCase()}`
}

function formatTemperature(value: number) {
  const rounded = Math.round(value)

  if (rounded > 0) {
    return `+${rounded}°`
  }

  return `${rounded}°`
}

function CurrentWeather({ weather }: CurrentWeatherProps) {
  const { location, current } = weather

  // Первый элемент дневного прогноза — сегодняшний день.
  const today = weather.daily[0]

  // Определяем индивидуальный или общий фон.
  const cityKey = getCityKey(location.name, location.country)
  const customBackground = cityBackgrounds[cityKey]
  const selectedBackground = customBackground ?? defaultBackground

  // Запоминаем неудачную загрузку изображения для конкретного города.
  const [failedBackground, setFailedBackground] = useState<{
    cityKey: string
    source: string
  } | null>(null)

  // Определяем, какое изображение показывать.
  const backgroundSrc =
    failedBackground?.cityKey === cityKey
      ? failedBackground.source === defaultBackground
        ? ''
        : failedBackground.source === selectedBackground
          ? defaultBackground
          : selectedBackground
      : selectedBackground

  // При ошибке загрузки запоминаем проблемное изображение.
  function handleBackgroundError() {
    setFailedBackground({
      cityKey,
      source: backgroundSrc,
    })
  }

  return (
    <section
      className={`
        relative mt-6 overflow-hidden rounded-2xl
        border border-white/10 p-6 sm:p-8
        ${
          current.isDay
            ? 'bg-gradient-to-br from-sky-950 via-slate-900 to-slate-950'
            : 'bg-gradient-to-br from-indigo-950 via-slate-950 to-slate-900'
        }
      `}
    >
      {/* Фоновое изображение города. */}
      {backgroundSrc && (
        <img
          key={`${cityKey}-${backgroundSrc}`}
          src={backgroundSrc}
          alt=""
          aria-hidden="true"
          onError={handleBackgroundError}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Затемнение для читаемости текста. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-950/70 via-slate-950/55 to-slate-950/80" />

      <div className="relative z-10">
        <p className="text-sm text-slate-300">
          ТЕКУЩАЯ ПОГОДА
        </p>

        <h2 className="mt-2 text-xl font-medium text-white">
          {location.name}, {location.country}
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-6 sm:gap-8">
          <div className="flex items-center gap-4">
            <WeatherIcon
              condition={current.condition}
              isDay={current.isDay}
              size={88}
            />

            <div>
              <p className="text-7xl font-light tracking-tight text-white sm:text-8xl">
                {formatTemperature(current.temperature)}
              </p>

              <p className="mt-3 text-lg text-slate-200">
                {conditionLabels[current.condition]}
              </p>

              <p className="mt-2 text-sm text-slate-300">
                Ощущается как{' '}
                {current.feelsLike !== null
                  ? formatTemperature(current.feelsLike)
                  : 'нет данных'}
              </p>

              {today && (
                <p className="mt-2 text-sm text-slate-300">
                  Макс. {formatTemperature(today.temperatureMax)}
                  {' · '}
                  Мин. {formatTemperature(today.temperatureMin)}
                </p>
              )}
            </div>
          </div>

          <div className="min-w-48 space-y-3 border-l border-white/20 pl-6">
            <div>
              <p className="text-xs text-slate-300">
                Влажность
              </p>
              <p className="text-lg text-white">
                {current.humidity !== null
                  ? `${current.humidity}%`
                  : 'Нет данных'}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-300">
                Скорость ветра
              </p>
              <p className="text-lg text-white">
                {current.windSpeed !== null
                  ? `${current.windSpeed} км/ч`
                  : 'Нет данных'}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-300">
                Давление
              </p>
              <p className="text-lg text-white">
                {current.pressure !== null
                  ? `${Math.round(current.pressure)} гПа`
                  : 'Нет данных'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Декоративное свечение поверх изображения. */}
      <div
        className="
          pointer-events-none absolute -right-16 -top-24
          z-10 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl
        "
      />
    </section>
  )
}

export default CurrentWeather
