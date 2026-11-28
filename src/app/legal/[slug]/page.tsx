import LegalView from "./_view";


export function generateStaticParams() {
  return ["privacy", "notice", "cookies"].map((slug) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <LegalView slug={(await params).slug} />;
}
