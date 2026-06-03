import ReactMarkdown from "react-markdown";

export function MdxContent({ content }: { content: string }) {
  return (
    <div className="prose prose-slate max-w-none font-body prose-headings:font-display prose-a:text-primary">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
