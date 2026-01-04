import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './assets/Home/Home.jsx';
import Root from './assets/layout/Root.jsx';
import Login from './assets/components/Login.jsx';
import Register from './assets/components/Register/Register.jsx';

const router = createBrowserRouter([
  {
    path: "/",
   Component:Root,
children:[
  {
    index:true,
    Component:Home,
  },
  {
    path:'login', Component:Login,
  },
  {
path:'/register' , Component:Register,
  },
]

  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
