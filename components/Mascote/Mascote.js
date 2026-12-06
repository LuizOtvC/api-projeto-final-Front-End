export default function Mascote({ emoji, children }) {
  return (
    <div className="mascote">
      <span className="mascote__emoji" aria-hidden="true">
        {emoji}
      </span>
      <p className="mascote__balao">{children}</p>
    </div>
  );
}