import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "./pages/Home";
import Version2 from "./pages/Version2";
import Version3 from "./pages/Version3";
import Version4 from "./pages/Version4";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "version2", Component: Version2 },
      { path: "version3", Component: Version3 },
      { path: "version4", Component: Version4 },
    ],
  },
]);
