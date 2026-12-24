import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/ui/input";

export default function PasswordInput({
  className = "",
  ...props
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">

      <Input
        {...props}
        type={visible ? "text" : "password"}
        className={`h-11 pr-12 ${className}`}
      />

      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        disabled={props.disabled}
        aria-label={
          visible ? "Hide password" : "Show password"
        }
        aria-pressed={visible}
        className="absolute right-3 top-1/2 z-10 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground"
      >

        {visible ? (
          <EyeOff className="size-4" />
        ) : (
          <Eye className="size-4" />
        )}

      </button>

    </div>
  );
}