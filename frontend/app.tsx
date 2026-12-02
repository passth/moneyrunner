import * as React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Error } from "components/error";
import { protectRoute } from "services/auth";

import { fundRoute, homeRoute, loginRoute, settingsRoute } from "./routes";

import { FundListPage } from "./pages/fund_list";
import { FundViewPage } from "./pages/fund_view";
import { SubscriptionPage } from "./pages/subscription";
import { Login } from "./pages/login";
import { SettingsPage } from "./pages/settings";

const router = createBrowserRouter([
  {
    path: homeRoute.$path(),
    element: <FundListPage />,
    errorElement: <Error />,
    loader: protectRoute,
  },
  {
    path: fundRoute.$path(),
    element: <FundViewPage />,
    errorElement: <Error />,
    loader: protectRoute,
  },
  {
    path: fundRoute.subscription.$path(),
    element: <SubscriptionPage />,
    errorElement: <Error />,
    loader: protectRoute,
  },
  {
    path: loginRoute.$path(),
    element: <Login />,
    errorElement: <Error />,
  },
  {
    path: settingsRoute.$path(),
    element: <SettingsPage />,
    errorElement: <Error />,
    loader: protectRoute,
  },
]);

export const App = () => <RouterProvider router={router} />;
