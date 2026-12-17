// Splits text into word spans so GSAP can reveal them one by one on scroll.
export default function SplitWords({ text }: { text: string }) {
  return <>{text.split(' ').map((w, i) => <span key={i}><span className="word">{w}</span>{' '}</span>)}</>;
}
