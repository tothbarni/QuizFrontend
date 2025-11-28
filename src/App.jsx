import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import "./App.css";
import PublicPage from "./pages/Public";
import AdminPage from "./pages/Admin";
import Layout from "./pages/Layout";
import { KerdesekProvider } from "./contexts/KerdesekContext";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/kezdolap" replace />,
      },
      {
        path: "kezdolap",
        element: <PublicPage />,
      },
      {
        path: "ujquiz",
        children: [
          {
            index: true,
            element: <AdminPage />,
          },
        ],
      },
    ],
  },

  {
    path: "*",
    element: (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>404 - Az oldal nem található</h1>
        <a href="/kezdolap">Vissza a főoldalra</a>
      </div>
    ),
  },
]);

function App() {
  return (
    <KerdesekProvider>
      <RouterProvider router={router} />
    </KerdesekProvider>
  );
}

export default App;