
import type { ReactNode } from 'react'

interface NavigationItem {
    label: string
    icon: ReactNode
    active?: boolean
}

const navigationItems: NavigationItem[] = [
    {
        label: 'Главная',
        active: true,
        icon: (
            <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
        ),
    },
    {
        label: 'Прогноз',
        icon: (
            <>
                {/* Облако. */}
                <path d="M4.5 13h8a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 3.5 8a2.8 2.8 0 0 0 1 5z" />

                {/* Термометр. */}
                <path d="M18 14.5V6a2 2 0 0 0-4 0v8.5a4 4 0 1 0 4 0z" />
                <path d="M16 11v6" />
            </>
        ),
    },
    {
        label: 'Карта',
        icon: (
            <>
                <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" />
                <path d="M9 3v15m6-12v15" />
            </>
        ),
    },
    {
        label: 'Избранное',
        icon: (
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
        ),
    },
    {
        label: 'Настройки',
        icon: (
            <>
                <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
                <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.7Z" />
            </>
        ),
    },
]

function Sidebar() {
    return (
        <aside
            className="
        sticky top-0 flex h-screen w-[76px] shrink-0 flex-col
        border-r border-white/10 bg-[#06111F]
        px-3 py-6
        md:w-56 md:px-5
      "
        >
            {/* Логотип и название проекта. */}
            <div className="flex flex-col items-center">
                <svg
                    viewBox="0 0 120 68"
                    className="h-12 w-20 md:h-14 md:w-24"
                    fill="none"
                    aria-label="Логотип AtmosView — горы и облака"
                    role="img"
                >
                    <g
                        stroke="#EBCB82"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        {/* Горный хребет. */}
                        <path d="M9 51 31 25l12 14 15-24 29 36 11-13 14 13" />
                        <path d="M9 55h103" opacity=".45" />

                        {/* Левое облако. */}
                        <path d="M5 19c0-3 2-5 5-5 1-4 7-5 10-2 4-1 7 2 7 6H5Z" />

                        {/* Правое облако. */}
                        <path d="M83 13c0-3 2-5 5-5 1-4 7-5 10-2 4-1 7 2 7 6H83Z" />
                    </g>
                </svg>

                <span className="mt-2 text-sm font-semibold tracking-[0.18em] text-[#F3E8D2] md:text-base">
                    AtmosView
                </span>
                <span className="mt-1 hidden text-[9px] tracking-[0.25em] text-slate-500 md:block">
                    WEATHER COMPANION
                </span>
            </div>

            <div className="my-7 h-px w-full bg-white/10" />

            {/* Навигация. */}
            <nav className="flex flex-col gap-2" aria-label="Основная навигация">
                {navigationItems.map((item) => (
                    <a
                        key={item.label}
                        href="#"
                        onClick={(event) => event.preventDefault()}
                        aria-current={item.active ? 'page' : undefined}
                        aria-label={item.label}
                        title={item.label}
                        className={`
              group flex h-10 items-center justify-center gap-3
              rounded-xl px-2 transition-all duration-200
              md:justify-start md:px-3
              ${item.active
                                ? 'border border-[#EBCB82]/25 bg-[#EBCB82]/[0.12] text-[#EBCB82] shadow-[0_0_14px_rgba(235,203,130,0.07)]'
                                : 'text-slate-400 hover:bg-white/[0.06] hover:text-[#EBCB82]'
                            }
            `}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            className="size-[19px] shrink-0"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            {item.icon}
                        </svg>

                        <span className="hidden text-sm md:inline">
                            {item.label}
                        </span>
                    </a>
                ))}
            </nav>

            {/* Нижняя декоративная часть. */}
            <div className="mt-auto hidden md:block">
                <p className="text-xs leading-5 text-slate-500">
                    Weather, wherever you are.
                </p>

                <div className="mt-4 h-px w-10 bg-gradient-to-r from-[#EBCB82]/60 to-transparent" />
            </div>
        </aside>
    )
}

export default Sidebar
