'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';

const productsRawData = [
  { id: 1, label: 'Product-A' },
  { id: 2, label: 'Product-B' },
  { id: 3, label: 'Product-C' },
  { id: 4, label: 'Product-D' },
  { id: 5, label: 'Product-E' },
  { id: 6, label: 'Product-F' },
];

export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const sort = searchParams.get('sort') || 'asc';

  const sortedProducts = useMemo(() => {
    const arr = [...productsRawData];
    return arr.sort((a, b) => (sort === 'desc' ? b.id - a.id : a.id - b.id));
  }, [sort]);

  const handleSort = (sortOrder) => {
    router.push(`/products?sort=${sortOrder}`);
  };

  const handleClick = (id) => {
    router.push(`/products/${id}`);
  };
  return (
    <div>
      <h2>상품 리스트</h2>
      <div>
        <button onClick={() => handleSort('asc')}>ASC(오름차순)</button>
        <button onClick={() => handleSort('desc')}>DESC(내림차순)</button>
      </div>
      <ul>
        {sortedProducts.map((product) => (
          <li key={product.id} onClick={() => handleClick(product.id)}>
            {product.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
