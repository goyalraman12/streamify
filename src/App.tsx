import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "@/contexts/auth-context";
import Auth from "@/pages/Auth";

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="/sign-in" element={<Auth />} />
        <Route path="/sign-up" element={<Auth />} />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
