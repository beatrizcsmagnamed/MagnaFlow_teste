import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, BookOpen, Mail, LogOut, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/auth";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/catalogo", label: "Catálogo", icon: BookOpen },
  { to: "/contato", label: "Contato", icon: Mail },
  { to: "/login", label: "Login Cliente", icon: LogIn },
  { to: "/login-funcionario", label: "Login Funcionário", icon: LogIn },
];

const DashboardNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-card shadow-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-xl font-bold">
          <span className="text-foreground">Magna</span>
          <span className="text-primary">Flow</span>
        </Link>
        <nav className="flex items-center gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <Button
              key={to}
              asChild
              variant={location.pathname === to ? "default" : "ghost"}
              size="sm"
              className="gap-1.5 font-body"
            >
              <Link to={to}>
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            </Button>
          ))}
          <Button onClick={handleLogout} variant="ghost" size="sm" className="gap-1.5 text-muted-foreground ml-2">
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sair</span>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default DashboardNav;
