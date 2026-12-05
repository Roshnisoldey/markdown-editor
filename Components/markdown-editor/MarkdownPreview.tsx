import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github.css";

interface MarkdownPreviewProps {
  content: string;
}

export default function MarkdownPreview({
  content,
}: MarkdownPreviewProps) {
  return (
    <div className="prose prose-sm max-w-none p-4 dark:prose-invert">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}