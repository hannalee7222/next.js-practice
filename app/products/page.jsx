import ProductList from '@/components/products/List';

const productsRawData = [
  { id: 1, label: 'Product-A' },
  { id: 2, label: 'Product-B' },
  { id: 3, label: 'Product-C' },
  { id: 4, label: 'Product-D' },
  { id: 5, label: 'Product-E' },
  { id: 6, label: 'Product-F' },
];

export default function ProductsPage() {
  return (
    <div>
      <h2>상품 리스트</h2>
      <div>
        <ProductList products={productsRawData} />
      </div>
    </div>
  );
}
