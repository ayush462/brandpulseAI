import {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  Sparkles,
  Building2,
  PanelLeft,
  AlertCircle,
  Loader2,
  Plus,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import PageHeader from "@/components/common/PageHeader";

import ChatSidebar from "@/components/chat/ChatSidebar";
import ChatEmptyState from "@/components/chat/ChatEmptyState";
import ChatMessage from "@/components/chat/ChatMessage";
import ChatComposer from "@/components/chat/ChatComposer";
import ChatTypingIndicator from "@/components/chat/ChatTypingIndicator";

import useBrandStore from "@/store/brand.store.js";
import useChatStore from "@/store/chat.store.js";

import {
  useConversations,
  useMessages,
  useCreateConversation,
  useSendMessage,
} from "@/hooks/useChat";


const ChatPage = () => {

  const activeBrandId = useBrandStore(
    (state) => state.activeBrandId
  );


  if (!activeBrandId) {

    return (

      <div className="space-y-6">

        <PageHeader
          title="AI Assistant"
          description="Your intelligent brand and marketing assistant."
        />

        <div className="flex min-h-80 flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-6 text-center">

          <Building2 className="size-10 text-muted-foreground" />

          <h3 className="font-semibold">

            No brand selected

          </h3>

          <p className="text-sm text-muted-foreground">

            Select or create a brand to start chatting.

          </p>

        </div>

      </div>

    );

  }


  return (

    <BrandChat

      key={activeBrandId}

      brandId={activeBrandId}

    />

  );

};


const BrandChat = ({ brandId }) => {

  const storedConversationId = useChatStore(
    (state) => state.activeConversationId
  );

  const activeChatBrandId = useChatStore(
    (state) => state.activeChatBrandId
  );

  const setActiveConversation = useChatStore(
    (state) => state.setActiveConversation
  );

  const clearActiveConversation = useChatStore(
    (state) => state.clearActiveConversation
  );


  const activeConversationId =
    activeChatBrandId === brandId
      ? storedConversationId
      : null;


  // Local UI state

  const [input, setInput] = useState("");

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [pendingMessage, setPendingMessage] =
    useState(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);


  const messagesScrollRef = useRef(null);

  const submitLock = useRef(false);

  const mountedRef = useRef(true);


  // Server-side data

  const conversationsQuery =
    useConversations(brandId);

  const messagesQuery =
    useMessages(activeConversationId);


  const createMutation =
    useCreateConversation(brandId);

  const sendMutation =
    useSendMessage(brandId);


  const conversations = Array.isArray(
    conversationsQuery.data
  )
    ? conversationsQuery.data
    : [];


  const messages = Array.isArray(
    messagesQuery.data
  )
    ? messagesQuery.data
    : [];


  const isSending =
    isSubmitting ||
    createMutation.isPending ||
    sendMutation.isPending;


  // Protect against updates after brand changes
  // or navigation away from the chat page.

  useEffect(() => {

    mountedRef.current = true;

    return () => {

      mountedRef.current = false;

    };

  }, []);


  // Automatic scrolling

  useEffect(() => {

    const container = messagesScrollRef.current;

    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: "auto" });
    }

  }, [
    messages.length,
    pendingMessage,
    isSending,
    activeConversationId,
  ]);


  // Start new chat

  const handleNewChat = () => {

    if (isSending) return;

    clearActiveConversation();

    setInput("");

    setPendingMessage(null);

    setSidebarOpen(false);

  };


  // Select existing conversation

  const handleSelectConversation = (conversationId) => {

    if (isSending) return;

    setActiveConversation(
      conversationId,
      brandId
    );

    setInput("");

    setPendingMessage(null);

    setSidebarOpen(false);

  };


  // Send message

  const handleSend = async (rawMessage) => {

    const message = rawMessage?.trim();

    if (!message || submitLock.current) return;


    submitLock.current = true;

    setIsSubmitting(true);

    setInput("");

    setPendingMessage({

      id: `pending-${Date.now()}`,

      role: "user",

      content: message,

    });


    let conversationId = activeConversationId;


    try {

      // Create conversation on first message

      if (!conversationId) {

        const conversation =
          await createMutation.mutateAsync(
            message.slice(0, 60)
          );


        conversationId = conversation?.id;


        if (!conversationId) {

          throw new Error(
            "Conversation ID was not returned"
          );

        }


        if (
          !mountedRef.current ||
          useBrandStore.getState().activeBrandId !== brandId
        ) {

          return;

        }


        setActiveConversation(
          conversationId,
          brandId
        );

      }


      // Send message to backend

      await sendMutation.mutateAsync({

        conversationId,

        message,

      });

    } catch (error) {

      console.error("Chat request failed:", error);


      // Restore draft only if conversation creation failed.
      // A failed send may already have persisted the message.

      if (mountedRef.current && !conversationId) {

        setInput(message);

      }

    } finally {

      submitLock.current = false;


      if (mountedRef.current) {

        setPendingMessage(null);

        setIsSubmitting(false);

      }

    }

  };


  // Avoid displaying the optimistic message twice
  // when the backend has already persisted it.

  const lastMessage = messages.at(-1);

  const pendingAlreadySaved =

    pendingMessage &&
    lastMessage?.role === "user" &&
    (lastMessage.content ?? lastMessage.message) ===
      pendingMessage.content;


  const showPendingMessage =
    pendingMessage && !pendingAlreadySaved;


  const isLoadingMessages =
    !!activeConversationId &&
    messagesQuery.isPending &&
    !pendingMessage;


  const hasMessages =
    messages.length > 0 ||
    !!pendingMessage ||
    isSending;


  return (

    <div className="min-w-0">


      <div className="relative flex h-[calc(100dvh-112px)] min-h-0 w-full overflow-hidden rounded-xl border bg-background">


        {/* Desktop Sidebar */}

        <div className="hidden w-52 shrink-0 border-r lg:block">

          <ChatSidebar

            conversations={conversations}

            activeConversationId={activeConversationId}

            onSelect={handleSelectConversation}

            onNewChat={handleNewChat}

            isLoading={conversationsQuery.isPending}

            isError={conversationsQuery.isError}

            onRetry={conversationsQuery.refetch}

            disabled={isSending}

          />

        </div>


        {/* Mobile Sidebar */}

        {sidebarOpen && (

          <div className="absolute inset-0 z-30 flex lg:hidden">

            <button

              type="button"

              aria-label="Close conversation sidebar"

              onClick={() => setSidebarOpen(false)}

              className="absolute inset-0 bg-black/40"

            />

            <div className="relative z-10 h-full w-64 max-w-[85%] border-r bg-background">

              <ChatSidebar

                conversations={conversations}

                activeConversationId={activeConversationId}

                onSelect={handleSelectConversation}

                onNewChat={handleNewChat}

                isLoading={conversationsQuery.isPending}

                isError={conversationsQuery.isError}

                onRetry={conversationsQuery.refetch}

                disabled={isSending}

              />

            </div>

          </div>

        )}


        {/* Main Chat Area */}

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">


          {/* Chat Header */}

          <div className="flex shrink-0 items-center gap-3 border-b px-3 py-2">

            <Button

              variant="ghost"

              size="icon"

              className="lg:hidden"

              aria-label="Open conversation history"

              onClick={() => setSidebarOpen(true)}

            >

              <PanelLeft className="size-5" />

            </Button>


            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">

              <Sparkles className="size-5 text-primary" />

            </div>


            <div className="min-w-0 flex-1">

              <h2 className="truncate text-sm font-semibold">

                BrandPulse AI

              </h2>

              <p className="truncate text-xs text-muted-foreground">

                Brand intelligence assistant

              </p>

            </div>


            <Button

              variant="ghost"

              size="icon"

              disabled={isSending}

              onClick={handleNewChat}

              aria-label="New chat"

            >

              <Plus className="size-5" />

            </Button>

          </div>


          {/* Messages Container */}

          <div ref={messagesScrollRef} className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain">


            {isLoadingMessages ? (

              <div className="flex h-full items-center justify-center">

                <Loader2 className="size-7 animate-spin text-muted-foreground" />

              </div>

            ) : messagesQuery.isError &&
                activeConversationId &&
                !hasMessages ? (

              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">

                <AlertCircle className="size-8 text-destructive" />

                <h3 className="font-semibold">

                  Failed to load messages

                </h3>

                <Button

                  variant="outline"

                  onClick={() => messagesQuery.refetch()}

                >

                  Try Again

                </Button>

              </div>

            ) : !hasMessages ? (

              <ChatEmptyState

                onPromptSelect={handleSend}

                disabled={isSending}

              />

            ) : (

              <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-4 sm:px-6">


                {/* Persisted Messages */}

                {messages.map((message, index) => (

                  <ChatMessage

                    key={message.id ?? index}

                    message={message}

                    onFollowUp={handleSend}

                    disabled={isSending}

                  />

                ))}


                {/* Immediate User Message */}

                {showPendingMessage && (

                  <ChatMessage

                    message={pendingMessage}

                    disabled

                  />

                )}


                {/* AI Loading Indicator */}

                {isSending && (

                  <ChatTypingIndicator />

                )}




              </div>

            )}

          </div>


          {/* Message Composer */}

          <ChatComposer

            value={input}

            onChange={setInput}

            onSend={handleSend}

            isSending={isSending}

            disabled={isLoadingMessages}

          />

        </div>

      </div>

    </div>

  );

};

export default ChatPage;