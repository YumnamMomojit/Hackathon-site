export default function UserPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1 className="text-4xl font-bold">User #{params.id}</h1>
      <p>This is the page for a single user.</p>
    </div>
  );
}
