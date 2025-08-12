import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export const productApi=createApi({
    reducerPath:'productApi',
    baseQuery:fetchBaseQuery({
        baseUrl:'http://localhost:3005/'
    }),
    tagTypes:['product'],
    endpoints:(builder)=>({
        getProducts: builder.query({
            query:()=>'products',
            providesTags:(result)=>
                result?
            [...result.map(({id})=>({type:'product',id})),{type:'product',id:'LIST'}]:[{type:'product',id:'LIST'}]
        }),


       deleteProduct: builder.mutation({
  query: (id) => ({
    url: `products/${id}`,
    method: 'DELETE'
  }),
  invalidatesTags:(result,id)=>[{
    type:'product',id
  }]
}),
  addProduct: builder.mutation({
  query: (body) => ({
    url: `products/`,
    method: 'POST',
    body,
  }),
  invalidatesTags:[{
    type:'product',id:'LIST'
  }]
}),
 updateProduct: builder.mutation({
  query: ({id,updatedProduct}) => ({
    url:  `products/${id}`,
    method: 'PUT',
    body:updatedProduct,
  }),
  invalidatesTags:({id})=>[{
    type:'product',id
  }]
})

    })
})

export const {useGetProductsQuery, useDeleteProductMutation,useAddProductMutation,useUpdateProductMutation}=productApi;