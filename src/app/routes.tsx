import FoundingCohort from "@/pages/Landing/FoundingCohort.page";
import Homepage from "@/pages/Landing/Home.page";
import { createBrowserRouter } from "react-router-dom";

export const routes = createBrowserRouter([

  {
    path: "/",
    element: <Homepage />,
  },
  {
    path: "/foundingcohort",
    element: <FoundingCohort />,
  },
]);
