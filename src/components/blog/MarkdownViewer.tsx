import ReactMarkdown from 'react-markdown';

export default function MarkdownViewer({ content }: any) {
  return <ReactMarkdown>{content}</ReactMarkdown>;
}