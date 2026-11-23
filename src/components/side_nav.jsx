import {useLocation} from "react-router-dom";
import ButtonCircle from "./button_circle.jsx";
import NAV_ITEMS from "./nav_items.js";

const SideNav = () => {
    const {pathname} = useLocation()
    return (
        <nav className='fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-6 md:flex lg:right-[max(4px,calc(5vw-1.5rem))]'>
            {NAV_ITEMS.map(item => (
                <ButtonCircle
                    key={item.path}
                    label={item.label}
                    icon={item.icon}
                    link={item.path}
                    active={pathname === item.path}
                />
            ))}
        </nav>
    )
}

export default SideNav
