import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/AppContext";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { Link, useRouter } from "@tanstack/react-router";
import {
  LayoutDashboard,
  ListTodo,
  LogOut,
  Menu,
  User,
  Users,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { identity, clear } = useInternetIdentity();
  const { userProfile, isAdmin } = useAppContext();
  const router = useRouter();
  const isLoggedIn = !!identity && !!userProfile;

  const handleLogout = () => {
    clear();
    setMobileOpen(false);
    void router.navigate({ to: "/" });
  };

  const navLinks = isLoggedIn
    ? [
        { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
        { label: "Tasks", to: "/tasks", icon: ListTodo },
        { label: "Referral", to: "/referral", icon: Users },
        { label: "Wallet", to: "/wallet", icon: Wallet },
        ...(isAdmin ? [{ label: "Admin", to: "/admin", icon: User }] : []),
      ]
    : [{ label: "Referral Program", to: "/referral", icon: Users }];

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg brand-gradient shadow-glow-indigo">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">
            Task<span className="brand-gradient-text">Visit</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid="nav.link"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">
                Hi,{" "}
                <span className="text-foreground font-medium">
                  {userProfile.name.split(" ")[0]}
                </span>
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="gap-2"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </Button>
            </div>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                asChild
                data-ocid="nav.login_button"
              >
                <Link to="/login">Login</Link>
              </Button>
              <Button
                size="sm"
                asChild
                className="brand-gradient text-white border-0 hover:opacity-90 transition-opacity"
                data-ocid="nav.register_button"
              >
                <Link to="/register">Register</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md hover:bg-muted transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          data-ocid="nav.hamburger_button"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-border/50 bg-background/95 backdrop-blur-xl"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  data-ocid="nav.link"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-sm font-medium"
                >
                  <link.icon className="h-4 w-4 text-muted-foreground" />
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-2 border-t border-border/50">
                {isLoggedIn ? (
                  <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="gap-2 w-full"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      asChild
                      data-ocid="nav.login_button"
                    >
                      <Link to="/login" onClick={() => setMobileOpen(false)}>
                        Login
                      </Link>
                    </Button>
                    <Button
                      asChild
                      className="brand-gradient text-white border-0"
                      data-ocid="nav.register_button"
                    >
                      <Link to="/register" onClick={() => setMobileOpen(false)}>
                        Register
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
