import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/auth-context/AuthProvider";
import Auth from "@/pages/Auth";
import Index from "@/pages/Index";
import TVShows from "@/pages/TVShows";
import Movies from "@/pages/Movies";
import NewPopular from "@/pages/NewPopular";
import MyList from "@/pages/MyList";
import Search from "@/pages/Search";
import { AuthenticatedLayout } from "./components/AuthenticatedLayout";
import { ThemeProvider } from "./contexts/theme-context/ThemeProvider";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider>
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/sign-in" element={<Auth />} />
            <Route path="/sign-up" element={<Auth />} />

            {/* Authenticated Routes */}
            <Route element={<AuthenticatedLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/tv-shows" element={<TVShows />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/new-popular" element={<NewPopular />} />
              <Route path="/my-list" element={<MyList />} />
              <Route path="/search" element={<Search />} />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
