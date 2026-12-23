import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {createBrowserRouter, Navigate, RouterProvider} from "react-router-dom";
import './styles/global.css'
import Layout from "./components/layout.jsx";
import Home from "./pages/home.jsx";
import NotFound from "./pages/not_found.jsx";
import Story from "./pages/story.jsx";

// Pages from the previous version of the site, so old links keep working.
// eslint-disable-next-line react-refresh/only-export-components
const MOVED = {
    '/about-me': '/#experience',
    '/projects': '/#projects',
    '/my-stories': '/#stories',
    '/contact': '/#contact',
}

const router = createBrowserRouter([
    {
        element: <Layout/>,
        children: [
            {path: '/', element: <Home/>},
            {path: '/stories/:slug', element: <Story/>},
            ...Object.entries(MOVED).map(([path, to]) => ({path, element: <Navigate to={to} replace/>})),
            {path: '*', element: <NotFound/>},
        ],
    },
])

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <RouterProvider router={router}/>
    </StrictMode>,
)
