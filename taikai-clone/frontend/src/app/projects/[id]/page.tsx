export default function ProjectPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1 className="text-4xl font-bold">Project #{params.id}</h1>
      <p>This is the page for a single project.</p>
    </div>
  );
}
