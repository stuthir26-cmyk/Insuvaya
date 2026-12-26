// Words float up one after another. The second sentence gets the second colour.
export default function FloatText({ text, second = "text-gold" }) {
  const sentences = text.split(/(?<=[.?!])\s+/);
  let count = 0;
  return sentences.map((sentence, i) => (
    <span key={sentence} className={`block ${i > 0 ? second : ""}`}>
      {sentence.split(" ").map((word) => {
        count += 1;
        return (
          <span key={count}>
            <span className="word" style={{ animationDelay: `${count * 0.06}s` }}>{word}</span>{" "}
          </span>
        );
      })}
    </span>
  ));
}
