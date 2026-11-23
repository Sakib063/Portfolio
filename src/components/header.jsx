import {Link, useLocation} from "react-router-dom";
import {useEffect, useState} from "react";
import {TwoTone} from "./headings.jsx";
import NAV_ITEMS from "./nav_items.js";

const Header = ({text, accent}) => {
    const [open, setOpen] = useState(false)
    const {pathname} = useLocation()

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [open])

    return (
        <>
            <header className='fixed left-0 top-0 z-50 flex h-16 w-full items-center justify-between bg-surface px-4 md:hidden'>
                <p className='truncate text-2xl font-bold uppercase'>
                    <TwoTone text={text} accent={accent}/>
                </p>
                <button type='button' aria-label='Open menu' aria-expanded={open}
                        className='flex text-3xl text-brand' onClick={() => setOpen(true)}>
                    <ion-icon name="menu-sharp"></ion-icon>
                </button>
            </header>

            <div
                className={`fixed inset-0 z-50 bg-surface p-4 transition-transform duration-300 md:hidden ${open ? 'translate-x-0' : 'pointer-events-none -translate-x-full'}`}
                aria-hidden={!open}
            >
                <div className='flex justify-end'>
                    <button type='button' aria-label='Close menu' className='flex text-3xl text-brand'
                            onClick={() => setOpen(false)}>
                        <ion-icon name="close-sharp"></ion-icon>
                    </button>
                </div>
                <nav>
                    <ul className='divide-y-2 divide-line text-2xl'>
                        {NAV_ITEMS.map(item => (
                            <li key={item.path}>
                                <Link to={item.path} onClick={() => setOpen(false)}
                                      tabIndex={open ? 0 : -1}
                                      className={`flex items-center gap-4 py-4 transition-colors duration-300 hover:text-brand ${pathname === item.path ? 'text-brand' : 'text-white'}`}>
                                    <ion-icon name={item.icon}></ion-icon>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </>
    )
}

export default Header
