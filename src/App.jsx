import { lazy, Suspense } from "react";
import { Agentation } from "agentation";

const days = {
  "/day1": lazy(() => import("./modules/LandingPage-Day1/Home")),
  // "/day2": lazy(() => import("./modules/LandingPage-Day2/Home")),
};

export default function App() {
  const path = window.location.pathname;
  const ActivePage = days[path] || days["/day1"]; // Defaults to Day 1!

  return (
    <>
      <Suspense fallback={null}>
        <ActivePage />
      </Suspense>
      {import.meta.env.DEV && <Agentation />}
    </>
  );
}
