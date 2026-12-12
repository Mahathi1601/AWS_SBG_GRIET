export function SectionHeading({ id, icon, children }) {
  return (
    <div className="section-heading">
      {icon}
      <h2 id={id}>{children}</h2>
    </div>
  );
}
