import { createRoot } from "react-dom/client";  // BASICALLY IT DEFINES WHERE TO RENDER THE REACT APP IN THE HTML FILE

import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './Components/Home'
import Contact from './Components/Contact'
import CountryDetail from './Components/CountryDetail'
import Error from './Components/Error'


const router = createBrowserRouter([
    {
        // PARENT ROUTE
        path: '/',
        element: <App />,
        errorElement: <Error />,
        // BELOW ARE THE CHILD ROUTES
        children: [
            {
                path: '/',
                element: <Home />,
            },

            {
                path: '/contact',
                element: <Contact />,
            },
            {
                path: '/:country',
                element: <CountryDetail />,

            },
        ],
    },
])






const root = createRoot(document.querySelector('#root'));

root.render(<RouterProvider router={router} />);