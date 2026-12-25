import { Sparkles } from "lucide-react";


const ChatTypingIndicator = () => {

  return (

    <div
      role="status"
      className="flex items-start gap-3"
    >

      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">

        <Sparkles className="size-4 animate-pulse text-primary" />

      </div>


      <div className="space-y-3">

        <p className="text-sm font-semibold">

          BrandPulse AI

        </p>

        <div className="flex items-center gap-1.5">

          <span className="size-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />

          <span className="size-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />

          <span className="size-2 animate-bounce rounded-full bg-muted-foreground" />

        </div>

        <p className="text-xs text-muted-foreground">

          Analyzing your brand context...

        </p>

      </div>

    </div>

  );

};

export default ChatTypingIndicator;