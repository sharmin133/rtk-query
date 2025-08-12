import React from 'react';
import { useDeleteProductMutation, useGetProductsQuery } from '../../services/productApi';

const ProductView = () => {
  const { data: products, isLoading, error } = useGetProductsQuery();

  const[deleteProduct]=useDeleteProductMutation()
  const handleDelete=async(id)=>{
    await deleteProduct(id)

  }
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong!</p>;

  return (
    <div>
      <h2>Product List</h2>
      <section>
        {products?.map((product) => (
          <article key={product.id}>
            <p>{product.title}</p>
            <p>{product.description}</p>
            <button onClick={()=>handleDelete(product.id)}>delete</button>
          </article>
        ))}
      </section>
    </div>
  );
};

export default ProductView;