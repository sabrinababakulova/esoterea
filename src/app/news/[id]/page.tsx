export default async function NewsArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-heading font-bold mb-4">News Article #{id}</h1>
      <p className="text-foreground/70">Full article content is coming soon.</p>
    </div>
  );
}
