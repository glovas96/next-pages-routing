export default function DocsPage({ slugPath }) {
  const label = slugPath.length ? slugPath.join(' / ') : '(index)';
  return (
    <>
      <h1>docs</h1>
      <p>
        optional catch-all <code>[[...slug]]</code> → {label}
      </p>
    </>
  );
}

export async function getServerSideProps({ params }) {
  const slug = params?.slug ?? [];
  return { props: { slugPath: slug } };
}