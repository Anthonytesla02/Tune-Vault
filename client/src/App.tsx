import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { PlayerProvider } from "@/lib/player-context";
import { useUser } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

import AuthPage from "@/pages/auth";
import LibraryPage from "@/pages/library";
import UploadPage from "@/pages/upload";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { data: user, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/auth" />;
  }

  return <Component />;
}

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/auth" component={AuthPage} />
        <Route path="/library">
          <ProtectedRoute component={LibraryPage} />
        </Route>
        <Route path="/upload">
          <ProtectedRoute component={UploadPage} />
        </Route>
        
        {/* Default redirect */}
        <Route path="/">
          {params => <Redirect to="/library" />}
        </Route>
        
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PlayerProvider>
        <Router />
        <Toaster />
      </PlayerProvider>
    </QueryClientProvider>
  );
}

export default App;
