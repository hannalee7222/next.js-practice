export default async function ProductDetailPage({ params }) {
  const id = params.id;

  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) {
    return <div>데이터를 불러오는 데 실패했습니다</div>;
  }

  const data = await res.json();

  return (
    <div>
      <h2>상품 상세 페이지</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
