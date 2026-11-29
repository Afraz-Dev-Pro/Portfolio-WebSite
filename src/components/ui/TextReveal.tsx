export function TextReveal({ text }: { text: string }) {
  return <span className="text-reveal" aria-hidden="true">{text.split(" ").map((word, wordIndex) => <span className="text-reveal-word" key={`${word}-${wordIndex}`}>{[...word].map((character, index) => <span className="text-reveal-char" key={`${character}-${index}`} style={{ "--char-index": index + wordIndex * 6 } as React.CSSProperties}>{character}</span>)}</span>).reduce<React.ReactNode[]>((result, word, index) => index ? [...result, " ", word] : [word], [])}</span>;
}
