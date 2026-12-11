
interface WeekNavigationProps {
  direction: 'previous' | 'next'
  disabled: boolean
  onClick: () => void
}

function WeekNavigation({
  direction,
  disabled,
  onClick,
}: WeekNavigationProps) {
  const isPrevious = direction === 'previous'

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isPrevious ? 'Предыдущая неделя' : 'Следующая неделя'}
      className="
        flex size-8 shrink-0 items-center justify-center
        rounded-full border border-white/10
        bg-white/[0.05] text-slate-300
        transition-all duration-200
        hover:border-[#EBCB82]/50
        hover:bg-white/10 hover:text-[#EBCB82]
        active:scale-95
        disabled:cursor-not-allowed disabled:opacity-30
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
        {isPrevious ? (
          <path d="m15 18-6-6 6-6" />
        ) : (
          <path d="m9 18 6-6-6-6" />
        )}
      </svg>
    </button>
  )
}

export default WeekNavigation
