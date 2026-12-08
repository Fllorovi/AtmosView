
import type { WeatherCondition } from '../types/weatherCondition'

interface WeatherIconProps {
  condition: WeatherCondition
  isDay: boolean
  size?: number
}

function WeatherIcon({
  condition,
  isDay,
  size = 88,
}: WeatherIconProps) {
  const sunColor = '#EBCB82'
  const cloudColor = '#C5D1E0'
  const rainColor = '#80B9E8'
  const snowColor = '#B9DDF5'

  const sun = (
    <g
      stroke={sunColor}
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    >
      <circle cx="32" cy="32" r="11" fill={sunColor} fillOpacity="0.2" />
      <path d="M32 7V13 M32 51V57 M7 32H13 M51 32H57 M14.3 14.3L18.5 18.5 M45.5 45.5L49.7 49.7 M49.7 14.3L45.5 18.5 M18.5 45.5L14.3 49.7" />
    </g>
  )

  const cloud = (
    <path
      d="M18 47H46C53 47 57 42 57 36C57 30 52 26 46 26C44 17 37 12 29 14C22 15 18 21 18 28C11 28 7 32 7 38C7 43 12 47 18 47Z"
      fill={cloudColor}
      fillOpacity="0.18"
      stroke={cloudColor}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  )

  function renderIcon() {
    switch (condition) {
      case 'clear':
        return isDay ? (
          sun
        ) : (
          <g fill="none" stroke={sunColor} strokeWidth="3">
            <path d="M42 12C29 12 20 22 20 34C20 45 29 54 40 54C45 54 50 52 54 48C39 49 29 39 29 26C29 20 34 14 42 12Z" fill={sunColor} fillOpacity="0.2" />
          </g>
        )

      case 'partly-cloudy':
        return (
          <>
            <g transform="translate(12 0) scale(0.85)">
              {sun}
            </g>
            <g transform="translate(9 12)">
              {cloud}
            </g>
          </>
        )

      case 'cloudy':
        return cloud

      case 'fog':
        return (
          <g stroke={cloudColor} strokeWidth="3" strokeLinecap="round">
            <path d="M10 22H54 M6 32H50 M12 42H56" />
            <path d="M18 13H46" opacity="0.5" />
          </g>
        )

      case 'drizzle':
      case 'rain':
      case 'heavy-rain':
        return (
          <>
            {cloud}
            <g
              stroke={rainColor}
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M20 53L17 59 M33 53L30 59" />
              {condition === 'heavy-rain' && (
                <>
                  <path d="M45 53L42 59 M26 61L23 67 M39 61L36 67" />
                </>
              )}
              {condition === 'drizzle' && (
                <path d="M45 53L43 57" />
              )}
            </g>
          </>
        )

      case 'snow':
      case 'heavy-snow':
        return (
          <>
            {cloud}
            <g
              stroke={snowColor}
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M20 55V63 M16 59H24 M17 56L23 62 M23 56L17 62" />
              <path d="M42 55V63 M38 59H46 M39 56L45 62 M45 56L39 62" />
              {condition === 'heavy-snow' && (
                <path d="M31 61V69 M27 65H35 M28 62L34 68 M34 62L28 68" />
              )}
            </g>
          </>
        )

      case 'sleet':
        return (
          <>
            {cloud}
            <g
              stroke={rainColor}
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M20 54L17 61 M43 54L40 61" />
            </g>
            <g fill={snowColor}>
              <circle cx="31" cy="60" r="3" />
            </g>
          </>
        )

      case 'thunderstorm':
        return (
          <>
            {cloud}
            <path
              d="M34 47L25 61H34L29 72L45 54H36L42 47Z"
              fill={sunColor}
              stroke={sunColor}
              strokeLinejoin="round"
            />
          </>
        )

      default:
        return (
          <text
            x="32"
            y="45"
            textAnchor="middle"
            fill={cloudColor}
            fontSize="38"
          >
            ?
          </text>
        )
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Погодная иконка"
    >
      {renderIcon()}
    </svg>
  )
}

export default WeatherIcon
