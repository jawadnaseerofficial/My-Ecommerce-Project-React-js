function SectionTitle({ title, description }: { title: string; description: string }) {
  return (
    <div className="section-title">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default SectionTitle;
