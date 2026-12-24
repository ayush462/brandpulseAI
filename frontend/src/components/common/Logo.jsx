import { Activity } from "lucide-react";
import { Link } from "react-router";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">

      <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">

        <Activity className="size-5" />

      </div>

      <span className="text-xl font-semibold tracking-tight">
        BrandPulse
        <span className="text-primary"> AI</span>
      </span>

    </Link>
  );
}