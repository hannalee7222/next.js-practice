export default function ProductList({ products }) {
  return (
    <ul>
      {products.map((item) => (
        <li key={item.id}>{item.label}</li>
      ))}
    </ul>
  );
}
