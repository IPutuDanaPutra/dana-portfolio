export function EdgeFade({ edge }: { edge: "top" | "bottom" }) {
  return (
    <div className={`edge-fade ${edge}`}>
      {Array.from({ length: 6 }, (_, n) => (
        <i key={n} />
      ))}
    </div>
  );
}
