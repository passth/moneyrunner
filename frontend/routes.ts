import { route } from "react-router-typesafe-routes";

export const homeRoute = route({ path: "" });
export const loginRoute = route({ path: "login" });
export const settingsRoute = route({ path: "settings" });
export const fundRoute = route({
  path: "fund/:fundId",
  children: { subscription: route({ path: "subscription/:subscriptionId" }) },
});
