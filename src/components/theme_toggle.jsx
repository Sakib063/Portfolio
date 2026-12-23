import {useEffect, useState} from "react";

const systemTheme = () => matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

// Follows the system theme until the visitor picks one. index.html applies a
// saved choice before first paint, so there is no flash.
const ThemeToggle = () => {
    const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || systemTheme())

    useEffect(() => {
        const media = matchMedia('(prefers-color-scheme: dark)')
        const follow = () => {
            if (!document.documentElement.dataset.theme) setTheme(systemTheme())
        }
        media.addEventListener('change', follow)
        return () => media.removeEventListener('change', follow)
    }, [])

    const next = theme === 'dark' ? 'light' : 'dark'
    const toggle = () => {
        document.documentElement.dataset.theme = next
        try {
            localStorage.setItem('theme', next)
        } catch {
            // Storage can be blocked; the choice then lasts for this visit only.
        }
        setTheme(next)
    }

    return (
        <button type='button' onClick={toggle} aria-label={`Switch to ${next} theme`}
                className='grid size-11 cursor-pointer place-items-center rounded-md transition-colors hover:text-accent'>
            <svg viewBox='0 0 20 20' className='size-5' aria-hidden='true'>
                <circle cx='10' cy='10' r='7.25' fill='none' stroke='currentColor' strokeWidth='1.5'/>
                <path d='M10 2.75a7.25 7.25 0 0 1 0 14.5z' fill='currentColor'/>
            </svg>
        </button>
    )
}

export default ThemeToggle
