import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import OilLogistics from "./pages/OilLogistics"; 
import SolarEnergy from "./pages/SolarEnergy";
import ItMaintainance from "./pages/ItMaintainance";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          <Route path="/oil-logistics" element={<OilLogistics />} />
          <Route path="/solar-energy" element={<SolarEnergy />} />
          
          {/* BARIS YANG DITAMBAHKAN UNTUK IT MAINTENANCE */}
          <Route path="/it-maintenance" element={<ItMaintainance />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;