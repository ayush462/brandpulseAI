import { useState } from "react";
import { Link } from "react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import Logo from "@/components/common/Logo";
import ThemeSelector from "@/components/common/ThemeSelector";

const links = [
  { name: "Features", href: "#features" },
  { name: "How it works", href: "#workflow" },
  { name: "About", href: "#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">

      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        <Logo />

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

        <div className="hidden items-center gap-3 md:flex">

          <ThemeSelector />

          <Link to="/login">
            <Button variant="ghost">
              Log in
            </Button>
          </Link>

          <Link to="/register">
            <Button>
              Get started
              <ArrowUpRight className="size-4" />
            </Button>
          </Link>

        </div>

        <div className="flex items-center gap-2 md:hidden">

          <ThemeSelector />

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </Button>

        </div>

      </nav>

      {open && (
        <div className="space-y-4 border-t bg-background p-5 md:hidden">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm text-muted-foreground hover:text-foreground"
            >
              {link.name}
            </a>
          ))}

          <div className="grid grid-cols-2 gap-3">

            <Link to="/login">
              <Button variant="outline" className="w-full">
                Log in
              </Button>
            </Link>

            <Link to="/register">
              <Button className="w-full">
                Get started
              </Button>
            </Link>

          </div>

        </div>
      )}

    </header>
  );
}