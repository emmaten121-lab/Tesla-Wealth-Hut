import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, LogOut, LayoutDashboard } from "lucide-react";
import AuthModal from "@/components/auth/AuthModal";
import { useState } from "react";

export default function Navbar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Plans", href: "/#plans" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2 font-bold text-xl tracking-tight">
          <span className="text-primary text-2xl">⚡</span>
          <span className="text-foreground">Tesla King</span>
          <span className="text-primary">Investments</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <>
              <div className="text-sm font-medium mr-2">
                Hi, <span className="text-primary">{user.username}</span>
              </div>
              <Link href="/dashboard">
                <Button variant="outline" size="sm" className="gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={() => logout()} title="Log out">
                <LogOut className="h-5 w-5 text-muted-foreground hover:text-destructive" />
              </Button>
            </>
          ) : (
            <Button 
              className="bg-primary hover:bg-blue-700 text-white shadow-lg hover:shadow-primary/30"
              onClick={() => setIsAuthOpen(true)}
            >
              Get Started
            </Button>
          )}
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col space-y-6 mt-6">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    className="text-lg font-medium hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-6 border-t">
                  {user ? (
                    <div className="flex flex-col gap-3">
                       <div className="font-medium text-sm text-muted-foreground mb-2">
                        Signed in as {user.username}
                      </div>
                      <Link href="/dashboard">
                        <Button className="w-full justify-start gap-2">
                          <LayoutDashboard className="h-4 w-4" />
                          Dashboard
                        </Button>
                      </Link>
                      <Button variant="outline" className="w-full justify-start gap-2" onClick={() => logout()}>
                        <LogOut className="h-4 w-4" />
                        Log Out
                      </Button>
                    </div>
                  ) : (
                    <Button 
                      className="w-full bg-primary hover:bg-blue-700 text-white"
                      onClick={() => setIsAuthOpen(true)}
                    >
                      Get Started
                    </Button>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </nav>
  );
}
