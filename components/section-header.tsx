/** Sentence-case title over a softer description, shared by every home-page section. */
export function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
