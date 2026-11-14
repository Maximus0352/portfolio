export default function Tag({ children, mono = true }) {
  return <span className={`tag${mono ? " tag--mono" : ""}`}>{children}</span>;
}
