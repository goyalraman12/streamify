import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ProtectedRoute } from "./ProtectedRoute";

export const AuthenticatedLayout = () => {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Header />

        <main>
          <Outlet />
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
};
