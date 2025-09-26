import "./App.css";
import PrivateLayout from "./layout/PrivateLayout";
import { ThemeProvider } from "@/components/theme-provider";
import Dashboard from "./pages/dashboard";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { AuthProvider } from "./context/AuthContext";
import AuthLayout from "./layout/AuthLayout";
import Login from "./pages/login";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "./store";
import QueryProvider from "./providers/QueryProvider";

function App() {
    const router = createBrowserRouter([
        // Public
        {
            path: "/login",
            element: (
                <AuthLayout>
                    <Login />
                </AuthLayout>
            ),
        },
        { path: "/about", element: <>About</> },

        // Private group
        {
            path: "/",
            element: <PrivateLayout />,
            children: [
                { index: true, element: <Dashboard /> }, // `/`
                { path: "settings", element: <>Settings</> }, // `/settings`
            ],
        },
    ]);

    return (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <QueryProvider>
                <ReduxProvider store={store}>
                    <AuthProvider>
                        <RouterProvider router={router} />
                    </AuthProvider>
                </ReduxProvider>
            </QueryProvider>
        </ThemeProvider>
    );
}

export default App;
