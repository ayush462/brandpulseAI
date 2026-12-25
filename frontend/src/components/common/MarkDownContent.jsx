import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const MarkdownContent = ({ content }) => {

  if (!content) return null;

  return (

    <div className="min-w-0 break-words text-sm leading-7">

      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{

          h1: ({ children }) => (
            <h1 className="mb-4 mt-6 text-2xl font-bold">
              {children}
            </h1>
          ),

          h2: ({ children }) => (
            <h2 className="mb-3 mt-6 border-b pb-2 text-xl font-semibold">
              {children}
            </h2>
          ),

          h3: ({ children }) => (
            <h3 className="mb-2 mt-5 text-lg font-semibold">
              {children}
            </h3>
          ),

          h4: ({ children }) => (
            <h4 className="mb-2 mt-4 font-semibold">
              {children}
            </h4>
          ),

          p: ({ children }) => (
            <p className="mb-4 leading-7">
              {children}
            </p>
          ),

          ul: ({ children }) => (
            <ul className="mb-4 list-disc space-y-2 pl-6">
              {children}
            </ul>
          ),

          ol: ({ children }) => (
            <ol className="mb-4 list-decimal space-y-2 pl-6">
              {children}
            </ol>
          ),

          strong: ({ children }) => (
            <strong className="font-semibold">
              {children}
            </strong>
          ),

          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all text-primary underline underline-offset-4"
            >
              {children}
            </a>
          ),

          blockquote: ({ children }) => (
            <blockquote className="my-4 border-l-4 border-primary/30 bg-muted/40 p-4 italic">
              {children}
            </blockquote>
          ),

          table: ({ children }) => (
            <div className="my-4 overflow-x-auto rounded-lg border">
              <table className="w-full border-collapse text-sm">
                {children}
              </table>
            </div>
          ),

          th: ({ children }) => (
            <th className="border-b bg-muted p-3 text-left font-semibold">
              {children}
            </th>
          ),

          td: ({ children }) => (
            <td className="border-b p-3">
              {children}
            </td>
          ),

          code: ({ children }) => (
            <code className="rounded bg-muted px-1.5 py-1 text-xs">
              {children}
            </code>
          ),

          pre: ({ children }) => (
            <pre className="my-4 overflow-x-auto rounded-lg bg-muted p-4">
              {children}
            </pre>
          ),

          hr: () => (
            <hr className="my-6 border-border" />
          ),

          img: () => null,

        }}
      >
        {content}
      </ReactMarkdown>

    </div>

  );

};

export default MarkdownContent;