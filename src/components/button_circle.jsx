import {Link} from "react-router-dom";

const ButtonCircle = ({label, link, icon, active}) => {
    return (
        <Link
            to={link}
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            className={`group flex h-12 w-12 items-center justify-end gap-2 overflow-hidden rounded-full px-[15px] text-xl text-white transition-all duration-300 hover:w-32 ${active ? 'bg-brand' : 'bg-surface hover:bg-brand'}`}
        >
            <span className='hidden whitespace-nowrap text-sm font-semibold uppercase group-hover:inline'>
                {label}
            </span>
            <ion-icon name={icon}></ion-icon>
        </Link>
    )
}

export default ButtonCircle
