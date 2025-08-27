import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./pages/Layout.jsx";
import { Home } from "./pages/Home.jsx"; 
import { Demo } from "./pages/Demo.jsx"; 
import { Editcontact } from "./components/Editcontact.jsx"; 
import { Single } from "./pages/Single.jsx"; 

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, 
    children: [
      {
        path: "/", 
        element: <Home />,
      },
      {
        path: "/demo", 
        element: <Demo />,
      },
      {
        path: "/editcontact/:id", 
        element: <Editcontact />,
      },
      {
        path: "/addcontact", 
        element: <Editcontact />, 
      },
      {
        path: "/single/:id", 
        element: <Single />,
      },
      {
        path: "*",
        element: <h1 className="text-center mt-5">404  Pagina no conseguida intenta otra ruta por favor</h1>,
      },
    ],
  },
]);