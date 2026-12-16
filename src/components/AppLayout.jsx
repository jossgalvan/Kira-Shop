import { Outlet } from "react-router-dom";
import { AppNavbar } from "./AppNavbar";
import AppFooter from "./AppFooter";

export function AppLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">

      <AppNavbar />

      <main className="container flex-grow-1 py-4">
        <Outlet />
      </main>

      <AppFooter />

    </div>
  );
}