import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import ChannelView from "./components/ChannelView";
import MainMenu from "./components/MainMenu";
import { channels } from "./portfolio";
import "./index.css";

const router = createBrowserRouter([
    {
        element: <App />,
        children: [
            { index: true, element: <MainMenu /> },
            { path: "/main-menu", element: <MainMenu /> },
            ...channels.filter((channel) => !channel.external).map((channel) => ({
                path: channel.href,
                element: <ChannelView channel={channel} />,
            })),
            { path: "*", element: <main className="p-12"><h1>Page not found</h1><Link to="/">Return to menu</Link></main> },
        ],
    },
]);
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);
