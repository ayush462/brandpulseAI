import { useState } from "react";

import {
  Sparkles,
  User,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { toast } from "sonner";

import MarkdownContent from "@/components/common/MarkDownContent";

import {
  StrategyContent,
} from "@/components/reports/StrategySection";

import {
  normalizeMessageContent,
} from "@/utils/chat.utils.js";


const ChatMessage = ({
  message,
  onFollowUp,
  disabled,
}) => {

  const [copied, setCopied] = useState(false);

  const isUser = message.role === "user";

  const rawContent =
    message.content ?? message.message ?? "";


  const content = isUser
    ? {
        answer: String(rawContent),
        summary: "",
        recommendations: [],
        followUpQuestions: [],
      }
    : normalizeMessageContent(rawContent);


  const handleCopy = async () => {

    try {

      const text = typeof rawContent === "string"
        ? rawContent
        : JSON.stringify(rawContent, null, 2);

      await navigator.clipboard.writeText(text);

      setCopied(true);

      toast.success("Message copied");

    } catch {

      toast.error("Unable to copy message");

    }

  };


  return (

    <div
      className={`flex items-start gap-3 ${
        isUser ? "flex-row-reverse" : ""
      }`}
    >

      {/* Avatar */}

      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">

        {isUser ? (

          <User className="size-4" />

        ) : (

          <Sparkles className="size-4 text-primary" />

        )}

      </div>


      {/* User Message */}

      {isUser ? (

        <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl bg-muted px-4 py-3 text-sm leading-relaxed">

          {content.answer}

        </div>

      ) : (

        /* Assistant Message */

        <div className="min-w-0 flex-1 space-y-4">

          <p className="text-sm font-semibold">

            BrandPulse AI

          </p>


          <StrategyContent value={content.answer} />


          {/* Summary */}

          {content.summary && (

            <div className="space-y-2 rounded-xl border bg-muted/30 p-4">

              <h4 className="text-sm font-semibold">

                Key Summary

              </h4>

              <StrategyContent value={content.summary} />

            </div>

          )}


          {/* Recommendations */}

          {content.recommendations.length > 0 && (

            <div className="space-y-3">

              <h4 className="font-semibold">

                Recommendations

              </h4>

              <StrategyContent
                value={content.recommendations}
              />

            </div>

          )}


          {/* Follow-up Questions */}

          {content.followUpQuestions.length > 0 && (

            <div className="space-y-2">

              <p className="text-xs font-medium text-muted-foreground">

                Suggested follow-up questions

              </p>

              {content.followUpQuestions
                .filter((question) => typeof question === "string")
                .map((question, index) => (

                  <button

                    key={index}

                    type="button"

                    disabled={disabled}

                    onClick={() => onFollowUp?.(question)}

                    className="flex w-full items-center justify-between gap-3 rounded-lg border p-3 text-left text-sm transition-colors hover:bg-muted/50 disabled:opacity-50"

                  >

                    {question}

                    <ArrowUpRight className="size-4 shrink-0" />

                  </button>

                ))}

            </div>

          )}


          {/* Message Actions */}

          <Button

            variant="ghost"

            size="sm"

            onClick={handleCopy}

            aria-label="Copy response"

            className="text-muted-foreground"

          >

            {copied ? (

              <Check className="size-4 text-green-500" />

            ) : (

              <Copy className="size-4" />

            )}

            {copied ? "Copied" : "Copy"}

          </Button>

        </div>

      )}

    </div>

  );

};

export default ChatMessage;
