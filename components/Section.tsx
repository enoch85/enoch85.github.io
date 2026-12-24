export default function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="my-16 px-4">
      <div className="flex items-center gap-4 mb-8">
        <div className="section-icon"></div>
        <h2 className="text-3xl font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}
