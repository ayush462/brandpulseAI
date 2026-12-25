import {
  Plus,
  MessageSquare,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";


const ChatSidebar = ({
  conversations = [],
  activeConversationId,
  onSelect,
  onNewChat,
  isLoading,
  isError,
  onRetry,
  disabled,
}) => {

  return (

    <aside className="flex h-full min-h-0 w-full flex-col bg-muted/20">

      <div className="border-b p-4">

        <Button
          className="w-full"
          onClick={onNewChat}
          disabled={disabled}
        >

          <Plus className="size-4" />

          New Chat

        </Button>

      </div>


      <div className="flex-1 overflow-y-auto p-3">

        <p className="mb-3 px-2 text-xs font-medium text-muted-foreground">

          Conversations

        </p>


        {isLoading ? (

          <div className="space-y-3">

            {Array.from({ length: 5 }).map((_, index) => (

              <Skeleton
                key={index}
                className="h-10 w-full rounded-lg"
              />

            ))}

          </div>

        ) : isError ? (

          <div className="space-y-3 p-3 text-center">

            <AlertCircle className="mx-auto size-6 text-destructive" />

            <p className="text-xs text-muted-foreground">
              Failed to load conversations.
            </p>

            <Button
              size="sm"
              variant="outline"
              onClick={onRetry}
            >

              <RefreshCw className="size-3" />

              Retry

            </Button>

          </div>

        ) : conversations.length === 0 ? (

          <p className="px-2 text-xs text-muted-foreground">

            Your conversations will appear here.

          </p>

        ) : (

          <div className="space-y-1">

            {conversations.map((conversation) => (

              <button

                key={conversation.id}

                type="button"

                disabled={disabled}

                onClick={() => onSelect(conversation.id)}

                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors disabled:opacity-50 ${
                  activeConversationId === conversation.id
                    ? "bg-accent font-medium text-accent-foreground"
                    : "hover:bg-muted"
                }`}

              >

                <MessageSquare className="size-4 shrink-0 text-muted-foreground" />

                <span className="min-w-0 flex-1 truncate">

                  {conversation.title || "New conversation"}

                </span>

              </button>

            ))}

          </div>

        )}

      </div>

    </aside>

  );

};

export default ChatSidebar;