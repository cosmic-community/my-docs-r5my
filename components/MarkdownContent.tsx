// A lightweight, dependency-free renderer that handles plain text and basic
// markdown-ish content. If content already contains HTML it is rendered as-is.

interface MarkdownContentProps {
  content: string
  id?: string
}

function isProbablyHtml(text: string): boolean {
  return /<\/?[a-z][\s\S]*>/i.test(text)
}

export default function MarkdownContent({ content, id }: MarkdownContentProps) {
  if (!content) {
    return <p className="text-slate-500">No content available.</p>
  }

  if (isProbablyHtml(content)) {
    return (
      <div
        id={id}
        className="reading-content prose prose-slate max-w-none prose-headings:font-semibold prose-a:text-brand-600"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    )
  }

  // Render plain text preserving paragraphs and line breaks
  const paragraphs = content.split(/\n{2,}/)

  return (
    <div id={id} className="reading-content prose prose-slate max-w-none">
      {paragraphs.map((para, index) => (
        <p key={index} className="whitespace-pre-line">
          {para}
        </p>
      ))}
    </div>
  )
}