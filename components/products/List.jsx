'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';

export default function ProductList({ products }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sort = searchParams.get('sort') || 'asc';

  const sortedProducts = useMemo(() => {
    const arr = [...products];
    return arr.sort((a, b) => (sort === 'desc' ? b.id - a.id : a.id - b.id));
  }, [products, sort]);

  const handleSort = (sortOrder) => {
    router.push(`/products?sort=${sortOrder}`);
  };

  const handleClick = (id) => {
    router.push(`/products/${id}`);
  };

  return (
    <div>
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
