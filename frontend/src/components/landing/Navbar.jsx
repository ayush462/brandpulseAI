import { useState } from "react";
import { Link } from "react-router";

import {
  Menu,
  X,
  ArrowUpRight,
  LayoutDashboard,
} from "lucide-react";

import {
  Button,
  buttonVariants,
} from "@/components/ui/button";

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";

import Logo from "@/components/common/Logo";
import ThemeSelector from "@/components/common/ThemeSelector";

import { useAuthStore } from "@/store/auth.store.js";


const links = [
  { name: "Features", href: "#features" },
  { name: "How it works", href: "#workflow" },
  { name: "About", href: "#about" },
];


export default function Navbar() {

  const [open, setOpen] = useState(false);

  const user = useAuthStore((state) => state.user);

  const token = useAuthStore((state) => state.token);

  const isAuthenticated = !!user && !!token;


  const initials = (user?.name || user?.email || "U")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();


  return (

    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">

      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        <Logo />


        {/* Desktop Navigation */}

        <div className="hidden items-center gap-8 lg:flex">

          {links.map((link) => (

            <a
              key={link.name}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.name}
            </a>

          ))}

        </div>


        {/* Desktop Actions */}

        <div className="hidden items-center gap-3 lg:flex">

          <ThemeSelector />


          {isAuthenticated ? (

            <>

              <Link
                to="/dashboard"
                className={buttonVariants()}
              >

                <LayoutDashboard className="size-4" />

                Dashboard

              </Link>


              <Link
                to="/dashboard/settings"
                aria-label="Account settings"
                className="rounded-full transition-opacity hover:opacity-80"
              >

                <Avatar className="size-9 border">

                  <AvatarImage
                    src={user?.avatar}
                    alt={user?.name || "User"}
                  />

                  <AvatarFallback className="bg-primary/10 font-semibold text-primary">

                    {initials}

                  </AvatarFallback>

                </Avatar>

              </Link>

            </>

          ) : (

            <>

              <Link
                to="/login"
                className={buttonVariants({
                  variant: "ghost",
                })}
              >
                Log in
              </Link>


              <Link
                to="/register"
                className={buttonVariants()}
              >

                Get started

                <ArrowUpRight className="size-4" />

              </Link>

            </>

          )}

        </div>


        {/* Mobile Actions */}

        <div className="flex items-center gap-2 lg:hidden">

          <ThemeSelector />


          {isAuthenticated && (

            <Link
              to="/dashboard/settings"
              aria-label="Account settings"
            >

              <Avatar className="size-8 border">

                <AvatarImage
                  src={user?.avatar}
                  alt={user?.name || "User"}
                />

                <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">

                  {initials}

                </AvatarFallback>

              </Avatar>

            </Link>

          )}


          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen((previous) => !previous)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >

            {open ? <X /> : <Menu />}

          </Button>

        </div>

      </nav>


      {/* Mobile Navigation Menu */}

      {open && (

        <div className="space-y-4 border-t bg-background p-5 lg:hidden">

          {links.map((link) => (

            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >

              {link.name}

            </a>

          ))}


          {isAuthenticated ? (

            <div className="space-y-4 border-t pt-4">

              {/* User Information */}

              <div className="flex items-center gap-3">

                <Avatar className="size-10">

                  <AvatarImage
                    src={user?.avatar}
                    alt={user?.name || "User"}
                  />

                  <AvatarFallback className="bg-primary/10 font-semibold text-primary">

                    {initials}

                  </AvatarFallback>

                </Avatar>


                <div className="min-w-0 flex-1">

                  <p className="truncate text-sm font-semibold">

                    {user?.name || "User"}

                  </p>

                  <p className="truncate text-xs text-muted-foreground">

                    {user?.email}

                  </p>

                </div>

              </div>


              <Link
                to="/dashboard"
                onClick={() => setOpen(false)}
                className={buttonVariants({
                  className: "w-full",
                })}
              >

                <LayoutDashboard className="size-4" />

                Dashboard

              </Link>

            </div>

          ) : (

            <div className="grid grid-cols-2 gap-3">

              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className={buttonVariants({
                  variant: "outline",
                  className: "w-full",
                })}
              >

                Log in

              </Link>


              <Link
                to="/register"
                onClick={() => setOpen(false)}
                className={buttonVariants({
                  className: "w-full",
                })}
              >

                Get started

                <ArrowUpRight className="size-4" />

              </Link>

            </div>

          )}

        </div>

      )}

    </header>

  );

}