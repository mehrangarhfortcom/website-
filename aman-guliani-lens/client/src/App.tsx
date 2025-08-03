import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClientProvider } from "@tanstack/react-query";
import { Router, Route, Switch } from "wouter";
import { queryClient } from "@/lib/queryClient";
import Index from "./pages/Index";
import LandscapesPage from "./pages/LandscapesPage";
import ArchitecturePage from "./pages/ArchitecturePage";
import PortraitsPage from "./pages/PortraitsPage";
import StreetPage from "./pages/StreetPage";
import AbstractPage from "./pages/AbstractPage";
import StorePage from "./pages/StorePage";
import NotFound from "./pages/NotFound";

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Router>
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/landscapes" component={LandscapesPage} />
          <Route path="/architecture" component={ArchitecturePage} />
          <Route path="/portraits" component={PortraitsPage} />
          <Route path="/street" component={StreetPage} />
          <Route path="/abstract" component={AbstractPage} />
          <Route path="/store" component={StorePage} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route component={NotFound} />
        </Switch>
      </Router>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
