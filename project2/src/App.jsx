import React from "react";
import Menu from "./pages/Menu.jsx";
import Hiring from "./pages/Hiring.jsx";
import Splash from "./pages/Splash.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Error from "./pages/Error.jsx";


function App() {
    const router = createBrowserRouter([
        { path: "/", element: <Splash /> },
        { path: "/menu", element: <Menu /> },
        { path: "/hiring", element: <Hiring /> },
        { path: "*", element: <Error /> }
    ]);

    return (
        <div>
            <RouterProvider router={router} />
        </div>
    );
}

export default App;

