import { Outlet } from "react-router-dom";
import { AppNavbar } from "./AppNavbar";

export function AppLayout() {
    
  return (
    <>
      <AppNavbar />
      <main className="container py-4 flex-grow-1">
        <Outlet />
      </main>
      <footer className="text-center py-4 border-top">
        Kira Shop · San José, Costa Rica
      </footer>
    </>
  );
}
