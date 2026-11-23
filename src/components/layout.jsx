import {useEffect} from "react";
import {useLocation} from "react-router-dom";
import Animate from "./animate.jsx";
import Header from "./header.jsx";
import Scroll from "./Scroll.jsx";
import SideNav from "./side_nav.jsx";

// Scrolls to #section links (e.g. /about-me#contact). Mounted inside Animate,
// so it only runs once the page content exists (after the intro loader).
const HashScroll = () => {
    const {hash} = useLocation()
    useEffect(() => {
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({behavior: 'smooth'})
    }, [hash])
    return null
}

// Shared page shell: loader, mobile header, scroll bar, side nav and a content
// column that leaves room for the fixed header (mobile) and side nav (md+).
const Layout = ({text, accent, children}) => (
    <Animate>
        <HashScroll/>
        <Header text={text} accent={accent}/>
        <Scroll/>
        <SideNav/>
        <main className='mx-auto w-full max-w-6xl px-4 pb-16 pt-24 sm:px-6 md:pl-8 md:pr-24 md:pt-12 lg:pr-28'>
            {children}
        </main>
    </Animate>
)

export default Layout
