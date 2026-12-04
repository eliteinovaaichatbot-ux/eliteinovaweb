import { RouterProvider } from "react-router-dom";
import { SmoothScroll } from "./components/layout/SmoothScroll";
import { router } from "./app/router";

export default function App() {
  return (
    <SmoothScroll>
      <RouterProvider router={router} />
    </SmoothScroll>
  );
}