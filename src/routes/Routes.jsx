import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import AddGroup from "../pages/AddGroup";
import AllGroups from "../pages/AllGroups";
import DetailsPage from "../pages/DetailsPage";
import Home from "../pages/Home";
import Login from "../pages/Login";
import MyGroups from "../pages/MyGroups";
import Register from "../pages/Register";
import UpdateGroup from "../pages/UpdateGroup";
import PrivateRoute from "./PrivateRoute";
import Error from "../pages/Error";



const Router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                path: "/",
                element: <Home />,
                loader: () =>
                    fetch("https://hobby-hub-server-one-eta.vercel.app/all-groups"),
            },
            {
                path: "/group/:id",
                element: (<PrivateRoute>
                    <DetailsPage />
                </PrivateRoute>),
                loader: ({ params }) =>
                    fetch(`https://hobby-hub-server-one-eta.vercel.app/group/${params.id}`),
            },
            {
                path: "/all-groups",
                element: <AllGroups />,
                loader: () =>
                    fetch("https://hobby-hub-server-one-eta.vercel.app/all-groups"),
            },
            {
                path: "/add-group",
                element: (
                    <PrivateRoute>
                        <AddGroup />
                    </PrivateRoute>
                ),
            },
            {
                path: "/my-groups",
                element: (
                    <PrivateRoute>
                        <MyGroups />
                    </PrivateRoute>
                ),
            },
            {
                path: "/update-group/:id",
                element: (
                    <PrivateRoute>
                        <UpdateGroup />
                    </PrivateRoute>
                ),
                loader: ({ params }) =>
                    fetch(`https://hobby-hub-server-one-eta.vercel.app/group/${params.id}`),
            },
            {
                path: "/login",
                element: <Login />,
            },
            {
                path: "/register",
                element: <Register />
            },
            {
                path: "/*",
                element: <Error />
            }
        ],
    },
]);

export default Router;
