import {Outlet, ScrollRestoration} from "react-router-dom";
import Header from "./header.jsx";
import Loader from "./loader.jsx";

const Layout = () => (
    <>
        <Loader/>
        <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:bg-paper focus:p-3'>
            Skip to content
        </a>
        <Header/>
        <main id='main'>
            <Outlet/>
        </main>
        <ScrollRestoration/>
    </>
)

export default Layout
