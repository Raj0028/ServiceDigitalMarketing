import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import PlatformPage from "@/pages/PlatformPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/facebook-ads" component={PlatformPage} />
      <Route path="/instagram-ads" component={PlatformPage} />
      <Route path="/google-ads" component={PlatformPage} />
      <Route path="/linkedin-ads" component={PlatformPage} />
      <Route path="/youtube-ads" component={PlatformPage} />
      <Route path="/tiktok-ads" component={PlatformPage} />
      <Route path="/reddit-ads" component={PlatformPage} />
      <Route path="/snapchat-ads" component={PlatformPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Navigation />
        <Router />
        <Footer />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
