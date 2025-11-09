import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/auth-context";
import Auth from "@/pages/Auth";
import Index from "@/pages/Index";
import { AuthenticatedLayout } from "./components/AuthenticatedLayout";

const App = () => (
  <>
    <Toaster />
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/sign-in" element={<Auth />} />
          <Route path="/sign-up" element={<Auth />} />

          {/* Authenticated Routes */}
          <Route element={<AuthenticatedLayout />}>
            <Route path="/" element={<Index />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </>
);

export default App;
