import { createSlice } from "@reduxjs/toolkit"

const initialProductState={
    isLoading:false,
    products:[],
    error:null
}

export const productSlice=createSlice({
    name:'products',
    initialProductState,
    reducer:{},
})

export default productSlice.reducer;
