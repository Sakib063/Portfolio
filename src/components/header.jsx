import {useRef} from "react";
import {Link, useLocation} from "react-router-dom";
import ThemeToggle from "./theme_toggle.jsx";

const LINKS = [
    {to: '/#experience', label: 'Experience'},
    {to: '/#projects', label: 'Projects'},
    {to: '/#research', label: 'Research'},
    {to: '/#achievements', label: 'Achievements'},
    {to: '/#education', label: 'Education'},
    {to: '/#stories', label: 'Stories'},
    {to: '/#contact', label: 'Contact'},
]

const Header = () => {
    const menu = useRef(null)
    const {pathname} = useLocation()

    return (
        <header className='sticky top-0 z-10 bg-paper'>
            <div className='shell flex h-16 items-center justify-between'>
                <Link to='/' className={`wide font-bold transition-colors hover:text-accent ${pathname === '/' ? 'brand-on-home' : ''}`}>
                    Saadman Sakib
                </Link>
                <div className='flex items-center gap-2 lg:gap-7'>
                    <nav aria-label='Main' className='hidden gap-7 lg:flex'>
                        {LINKS.map(link => (
                            <Link key={link.to} to={link.to} className='py-2 transition-colors hover:text-accent'>
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                    <button type='button' popoverTarget='menu' className='h-11 cursor-pointer px-3 font-medium lg:hidden'>
                        Menu
                    </button>
                    <ThemeToggle/>
                </div>
            </div>
            <nav id='menu' ref={menu} popover='auto' aria-label='Mobile'
                 className='menu border-b border-line bg-paper pb-6 text-ink'>
                <ul className='shell'>
                    {LINKS.map(link => (
                        <li key={link.to}>
                            <Link to={link.to} onClick={() => menu.current?.hidePopover()}
                                  className='wide block py-3 text-2xl font-bold'>
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    )
}

export default Header
