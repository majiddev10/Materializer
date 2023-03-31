import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

/** import all pages */
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import PageNotFound from "./Pages/PageNotFound";
import Recovery from "./Pages/Recovery";
import SignUp from "./Pages/SignUp";
import Profile from "./Pages/Profile";
import Reset from "./Pages/Reset";
import Media from "./Pages/Media";
import Projects from "./Pages/Projects";

/** auth middleware */
import { AuthorizeUser, NonAuthorizeUser, ProtectRoute } from "./middleware/auth";
import BackendDesigner from "./Pages/BackendDesigner";


/** root routes */
const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/register",
        element: (
            <NonAuthorizeUser>
                <SignUp />
            </NonAuthorizeUser>
        ),
    },
    {
        path: "/login",
        element: (
            <NonAuthorizeUser>
                <Login />
            </NonAuthorizeUser>
        ),
    },
    {
        path: "/profile",
        element: (
            <AuthorizeUser>
                <Profile />
            </AuthorizeUser>
        ),
    },
    {
        path: "/projects",
        element: (
            <AuthorizeUser>
                <Projects />
            </AuthorizeUser>
        ),
    },
    {
        path: "/collection",
        element: (
            <AuthorizeUser>
                <BackendDesigner />
            </AuthorizeUser>
        ),
    },
    {
        path: "/media",
        element: (
            <AuthorizeUser>
                <Media />
            </AuthorizeUser>
        ),
    },
    {
        path: "/recovery",
        element: (
            <NonAuthorizeUser>
                <Recovery />
            </NonAuthorizeUser>
        ),
    },
    {
        path: "/reset",
        element: (
            <ProtectRoute>
                <Reset />
            </ProtectRoute>
        ),
    },
    {
        path: "*",
        element: <PageNotFound />,
    },
]);

function App() {
    return (
        <main>
            <RouterProvider router={router}></RouterProvider>
        </main>
    );
}

export default App;
