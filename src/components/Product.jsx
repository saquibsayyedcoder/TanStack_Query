import { useMutation, useQuery } from '@tanstack/react-query'
import React from 'react'
import { useParams } from 'react-router-dom';
import axios from "axios";

const Product = () => {

  const params = useParams();
//Mutations
  const mutation = useMutation({
    mutationFn: (newPorduct) => {
      return axios.put(`https://dummyjson.com/products/${params.productId}`, newPorduct)
    },
  })

  const fetchPorduct = async () => {

             const response = await fetch (`https://dummyjson.com/productss/${params.productId}`);
            const data = await response.json();
            return data;
           }

  const {isLoading, 
     error,
      data: product,
    } = useQuery({ queryKey: ['product',params.productId], queryFn:fetchPorduct, //staleTime:10000 
      });
if(isLoading){
  return <h3>Loading......</h3>
}

if(error){
  return <h3>Error:{error.message}</h3>
}
if(mutation.isUpdating){
  return <h3>updating......</h3>
}
if(mutation.error){
  return <h3>There is some issue {error.message}</h3>
}
  return (
   <>
    <div>Product:{product.title}</div>
    <button
            onClick={() => {
              mutation.mutate({ title: 'Updated product' })
            }}
          >
            Create product
          </button>
   </>
  )
}

export default Product