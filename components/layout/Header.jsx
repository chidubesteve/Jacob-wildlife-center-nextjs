import { useState, useEffect } from "react";
import { Heart, Calendar, Leaf, User } from "lucide-react";
import badgerLogo from "../../public/images/logo.png";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { path: "/animals", label: "Animals", icon: Leaf },
  { path: "/events", label: "Events", icon: Calendar },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop/Tablet Header - Sticky Top */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 hidden md:block ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-md"
            : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src={badgerLogo}
              alt="Jacob Wildlife Centre"
              className="h-12 w-15"
              width={60}
              quality={100}
              height={60}
            />
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold text-primary">
                Jacob Wildlife Centre
              </span>
              <span className="text-xs text-muted-foreground">
                Rescuing British Wildlife
              </span>
            </div>
          </Link>

          <nav className="flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-2 font-body font-semibold transition-colors hover:text-primary ${
                  pathname === item.path ? "text-primary" : "text-foreground/80"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}

            {/* Login/Account Button */}
            {user ? (
              <Link
                href="/voucher"
                className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-semibold text-accent-foreground transition-all hover:scale-105"
              >
                <Heart className="h-4 w-4" />
                My Voucher
              </Link>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-semibold text-accent-foreground transition-all hover:scale-105"
              >
                <User className="h-4 w-4" />
                Subscribe
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Mobile Bottom Navigation - Fixed */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`flex flex-col items-center gap-1 px-4 py-2 transition-colors ${
                pathname === item.path
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-xs font-semibold">{item.label}</span>
            </Link>
          ))}

          {/* Mobile Login/Account */}
          <Link
            href={user ? "/voucher" : "/login"}
            className={`flex flex-col items-center gap-1 px-4 py-2 transition-colors ${
              pathname === "/login" || pathname === "/voucher"
                ? "text-accent"
                : "text-muted-foreground"
            }`}
          >
            {user ? (
              <Heart className="h-5 w-5" />
            ) : (
              <User className="h-5 w-5" />
            )}
            <span className="text-xs font-semibold">
              {user ? "Voucher" : "Login"}
            </span>
          </Link>
        </div>
      </nav>

      {/* Mobile Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={badgerLogo}
              alt="Jacob Wildlife Centre"
              className="h-10 w-auto"
              width={40}
              height={40}
            />
            <span className="font-display text-lg font-bold text-primary">
              Jacob Wildlife
            </span>
          </Link>
        </div>
      </header>
    </>
  );
};
