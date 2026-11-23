import {Link} from "react-router-dom";

// One pill button used everywhere. Renders a router Link (`to`), an external/file
// link (`href`), or a real <button> (`type` / `onClick`).
const BASE = 'group relative inline-flex items-center overflow-hidden whitespace-nowrap rounded-full border border-brand py-3 pl-6 pr-16 text-sm font-semibold uppercase text-white transition-colors duration-300 hover:bg-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:py-4 sm:pl-8 sm:text-base'

const Button = ({label, icon, to, href, download, type = 'button', onClick, disabled}) => {
    const content = (
        <>
            <span>{label}</span>
            <span className='absolute -right-px -top-px -bottom-px flex w-12 items-center justify-center rounded-full bg-brand text-lg sm:w-14'>
                <ion-icon name={icon}></ion-icon>
            </span>
        </>
    )

    if (to) {
        return <Link to={to} className={BASE}>{content}</Link>
    }
    if (href) {
        const external = !download && /^https?:/.test(href)
        return (
            <a href={href} download={download} className={BASE}
               {...(external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
                {content}
            </a>
        )
    }
    return (
        <button type={type} onClick={onClick} disabled={disabled}
                className={`${BASE} disabled:cursor-not-allowed disabled:opacity-60`}>
            {content}
        </button>
    )
}

export default Button
