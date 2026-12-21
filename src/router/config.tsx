import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import HomePage from "../pages/home/page";
import TaxSimulatorPage from "../pages/simulator/page";
import CareerSimulatorPage from "../pages/career/page";
import DxSimulatorPage from "../pages/dx/page";
import WallSimulatorPage from "../pages/wall/page";
import NisaSimulatorPage from "../pages/ideco-nisa/page";
import UnemploymentSimulatorPage from "../pages/unemployment/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/tax-simulator",
    element: <TaxSimulatorPage />,
  },
  {
    path: "/career-simulator",
    element: <CareerSimulatorPage />,
  },
  {
    path: "/dx-simulator",
    element: <DxSimulatorPage />,
  },
  {
    path: "/wall",
    element: <WallSimulatorPage />,
  },
  {
    path: "/ideco-nisa",
    element: <NisaSimulatorPage />,
  },
  {
    path: "/unemployment",
    element: <UnemploymentSimulatorPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;