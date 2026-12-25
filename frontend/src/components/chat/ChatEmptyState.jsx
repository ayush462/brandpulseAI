import {
  Sparkles,
  Search,
  Target,
  FileText,
  Users,
  ArrowUpRight,
} from "lucide-react";


const prompts = [

  {
    title: "Improve my SEO",
    description: "Discover organic growth opportunities",
    icon: Search,
    prompt: "Suggest an actionable SEO strategy for my brand.",
  },

  {
    title: "Marketing strategy",
    description: "Create a personalized growth plan",
    icon: Target,
    prompt: "Create a 30-day marketing strategy based on my brand research.",
  },

  {
    title: "Generate content",
    description: "Create engaging social media content",
    icon: FileText,
    prompt: "Generate five Instagram posts with captions and hashtags for my brand.",
  },

  {
    title: "Analyze competitors",
    description: "Discover competitive advantages",
    icon: Users,
    prompt: "Analyze my competitors and suggest ways to differentiate my brand.",
  },

];


const ChatEmptyState = ({ onPromptSelect, disabled }) => {

  return (

    <div className="flex min-h-full flex-col items-center justify-center px-4 py-10">

      <div className="w-full max-w-2xl space-y-8">

        <div className="space-y-4 text-center">

          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10">

            <Sparkles className="size-8 text-primary" />

          </div>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">

            How can I help your brand grow?

          </h2>

          <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">

            Ask questions about your brand, competitors,
            market analysis or generate personalized
            marketing content.

          </p>

        </div>


        <div className="grid gap-3 sm:grid-cols-2">

          {prompts.map((item) => (

            <button

              key={item.title}

              type="button"

              disabled={disabled}

              onClick={() => onPromptSelect(item.prompt)}

              className="group flex items-start gap-3 rounded-xl border bg-card p-4 text-left transition-colors hover:bg-muted/50 disabled:opacity-50"

            >

              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">

                <item.icon className="size-4 text-primary" />

              </div>

              <div className="min-w-0 flex-1 space-y-1">

                <p className="text-sm font-semibold">

                  {item.title}

                </p>

                <p className="text-xs text-muted-foreground">

                  {item.description}

                </p>

              </div>

              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />

            </button>

          ))}

        </div>

      </div>

    </div>

  );

};

export default ChatEmptyState;