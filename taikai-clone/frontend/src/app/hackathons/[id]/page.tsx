export default function HackathonPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1 className="text-4xl font-bold">Hackathon #{params.id}</h1>
      <p>This is the page for a single hackathon.</p>
    </div>
  );
}
