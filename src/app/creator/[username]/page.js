export default async function CreatorPage({ params }) {

  const { username } = await params;

  return (
    <div>
      <h1>Creator: {username}</h1>
    </div>
  );
}