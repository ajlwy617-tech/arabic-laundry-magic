export function PageHero({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="bg-sky-soft py-16 text-center sm:py-20">
      <div className="mx-auto max-w-3xl animate-fade-up px-5">
        <h1 className="text-4xl font-bold text-primary sm:text-5xl">{title}</h1>
        {sub && <p className="mt-4 text-lg text-primary/70">{sub}</p>}
      </div>
    </section>
  );
}
