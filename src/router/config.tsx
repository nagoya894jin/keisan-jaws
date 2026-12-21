import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import HomePage from "../pages/home/page";
import TaxSimulatorPage from "../pages/simulator/page";
import CareerSimulatorPage from "../pages/career/page";
import DxSimulatorPage from "../pages/dx/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/tax",
    element: <TaxSimulatorPage />,
  },
  {
    path: "/salary",
    element: <CareerSimulatorPage />,
  },
  {
    path: "/dx",
    element: <DxSimulatorPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;