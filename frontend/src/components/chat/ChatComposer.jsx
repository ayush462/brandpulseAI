import { useEffect, useRef } from "react";

import {
  ArrowUp,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";


const ChatComposer = ({
  value,
  onChange,
  onSend,
  isSending,
  disabled,
}) => {

  const textareaRef = useRef(null);


  useEffect(() => {

    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";

    textarea.style.height = `${Math.min(
      textarea.scrollHeight,
      180
    )}px`;

  }, [value]);


  const canSend =
    !!value.trim() &&
    !isSending &&
    !disabled;


  const handleSubmit = (event) => {

    event.preventDefault();

    if (canSend) {

      onSend(value);

    }

  };


  const handleKeyDown = (event) => {

    if (event.nativeEvent.isComposing) return;

    if (event.key === "Enter" && !event.shiftKey) {

      event.preventDefault();

      if (canSend) {

        onSend(value);

      }

    }

  };


  return (

    <div className="border-t bg-background p-3 sm:p-4">

      <div className="mx-auto max-w-3xl space-y-2">

        <form

          onSubmit={handleSubmit}

          className="rounded-2xl border bg-card p-3 shadow-sm focus-within:ring-1 focus-within:ring-ring"

        >

          <textarea

            ref={textareaRef}

            value={value}

            onChange={(event) => onChange(event.target.value)}

            onKeyDown={handleKeyDown}

            disabled={disabled || isSending}

            placeholder="Ask anything about your brand..."

            rows={1}

            aria-label="Chat message"

            className="min-h-10 max-h-[180px] w-full resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground"

          />


          <div className="flex items-center justify-between">

            <p className="hidden px-2 text-xs text-muted-foreground sm:block">

              Shift + Enter for a new line

            </p>

            <Button

              type="submit"

              size="icon"

              disabled={!canSend}

              aria-label="Send message"

              className="ml-auto rounded-full"

            >

              {isSending ? (

                <Loader2 className="size-4 animate-spin" />

              ) : (

                <ArrowUp className="size-5" />

              )}

            </Button>

          </div>

        </form>


        <p className="text-center text-[11px] text-muted-foreground">

          BrandPulse AI can make mistakes.
          Verify important business information.

        </p>

      </div>

    </div>

  );

};

export default ChatComposer;