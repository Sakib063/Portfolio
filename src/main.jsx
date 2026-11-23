import * as React from "react";
import * as ReactDOM from "react-dom/client";
import {createBrowserRouter, Navigate, RouterProvider} from "react-router-dom";
import './styles/global.css'
import Index from "./pages/Index.jsx";
import AboutMe from "./pages/about_me.jsx";
import Projects from "./pages/projects.jsx";
import Stories from "./pages/stories.jsx";

const router=createBrowserRouter([
    {
        path:'/',
        element:<Index />
    },
    {
        path:'/about-me',
        element:<AboutMe />
    },
    {
        path:'/projects',
        element:<Projects />
    },
    {
        path:'/contact',
        // Contact details now live on the About page; keep old links working.
        element:<Navigate to='/about-me#contact' replace />
    },
    {
        path:'/my-stories',
        element:<Stories />
    }
])

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <RouterProvider router={router}/>
  </React.StrictMode>,
)
