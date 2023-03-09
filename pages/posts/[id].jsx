export default function PostPage({ id }) {
  return (
    <>
      <h1>post {id}</h1>
      <p>Динамический сегмент: `pages/posts/[id].jsx`</p>
    </>
  );
}

export async function getServerSideProps({ params }) {
  return { props: { id: params.id } };
}