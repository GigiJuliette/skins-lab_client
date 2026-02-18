import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./index.css";
import App from "./App.tsx";
import { LoadoutEditPage } from "./pages/LoadoutEdit/LoadoutEditPage.tsx";

const router = createBrowserRouter([
  {
    element: <App />,
    children: [{ path: "/loadout/edit", element: <LoadoutEditPage /> }],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
