import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import HomePage from "../pages/home/page";
import TaxSimulatorPage from "../pages/simulator/page";
import CareerSimulatorPage from "../pages/career/page";
import DxSimulatorPage from "../pages/dx/page";
import WallSimulatorPage from "../pages/wall/page";
import FurusatoSimulatorPage from "../pages/furusato/page";
import MedicalSimulatorPage from "../pages/medical/page";
import NisaSimulatorPage from "../pages/ideco-nisa/page";
import UnemploymentSimulatorPage from "../pages/unemployment/page";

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
    path: "/furusato",
    element: <FurusatoSimulatorPage />,
  },
  {
    path: "/medical",
    element: <MedicalSimulatorPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;