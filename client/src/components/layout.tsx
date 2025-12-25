import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Music, Upload, LogOut, User } from "lucide-react";
import { useUser, useLogout } from "@/hooks/use-auth";
import { Player } from "@/components/player";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const { data: user } = useUser();
  const { mutate: logout } = useLogout();

  const navItems = [
    { href: "/library", icon: Music, label: "Library" },
    { href: "/upload", icon: Upload, label: "Upload" },
  ];

  if (!user) return <>{children}</>;

  return (
    <div className="flex h-screen bg-background overflow-hidden text-foreground font-sans">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 hidden md:flex flex-col border-r border-border bg-card/30 backdrop-blur-xl z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
            <Music className="w-6 h-6 text-white" />
          </div>
          <span className="font-display font-bold text-xl hidden lg:block tracking-tight">
            Sonic<span className="text-primary">Vault</span>
          </span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="no-underline">
              <div
                className={`
                  flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer
                  ${location === item.href
                    ? "bg-primary text-white shadow-lg shadow-primary/25 font-medium"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  }
                `}
              >
                <item.icon className="w-5 h-5" />
                <span className="hidden lg:block">{item.label}</span>
              </div>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-4 py-3 mb-2 rounded-xl bg-secondary/50">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent">
              <User className="w-4 h-4" />
            </div>
            <div className="hidden lg:block overflow-hidden">
              <p className="text-sm font-medium truncate">{user.username}</p>
            </div>
          </div>
          <button
            onClick={() => logout()}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden lg:block">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-32">
          {children}
        </div>
        
        {/* Player Bar */}
        <div className="absolute bottom-0 left-0 right-0 z-50">
          <Player />
        </div>
        
        {/* Mobile Nav */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-xl border-t border-border pb-safe z-40">
           {/* Player covers this usually, handled by layout stacking context or margin */}
        </div>
      </main>
    </div>
  );
}
