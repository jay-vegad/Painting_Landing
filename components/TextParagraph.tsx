const TextParagraph = ({ text }: { text: string }) => {
  return (
    <div className="text-neutral-900 text-4xl">
      <span>{text}</span>
    </div>
  );
};

export default TextParagraph;
