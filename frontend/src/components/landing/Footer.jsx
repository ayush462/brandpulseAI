import { Link } from "react-router";

import Logo from "@/components/common/Logo";

export default function Footer() {
  return (
    <footer className="border-t">

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        <div className="flex flex-col justify-between gap-8 md:flex-row">

          <div className="max-w-sm">

            <Logo />

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">

              Intelligent brand research, competitor analysis
              and marketing strategy powered by AI.

            </p>

          </div>

          <div className="grid grid-cols-2 gap-12 text-sm">

            <div className="space-y-3">

              <p className="font-medium">
                Platform
              </p>

              <a
                href="#features"
                className="block text-muted-foreground hover:text-primary"
              >
                Features
              </a>

              <a
                href="#workflow"
                className="block text-muted-foreground hover:text-primary"
              >
                How it works
              </a>

            </div>

            <div className="space-y-3">

              <p className="font-medium">
                Account
              </p>

              <Link
                to="/login"
                className="block text-muted-foreground hover:text-primary"
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="block text-muted-foreground hover:text-primary"
              >
                Register
              </Link>

            </div>

          </div>

        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row">

          <p>
            © {new Date().getFullYear()} BrandPulse AI.
            All rights reserved.
          </p>

          <p>
            Built for intelligent brand growth.
          </p>

        </div>

      </div>

    </footer>
  );
}