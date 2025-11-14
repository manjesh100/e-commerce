import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";


export type CartItem = {
    id: number;
    title: string;
    price: number;
    quantity: number;
    image: string;
};

const initialState = {
    cartItems: [],
    isLoading: true,
    isError: '',
    prdList: []
}

export const fetchProductList = createAsyncThunk('products/fetchProducts', async () => {
    try {
        const response = axios.get('https://dummyjson.com/products?limit=100');
        return (await response).data;
    } catch(error) {
        if(error instanceof Error){
            console.log(error.message);
        }
    }
});


const productSlice = createSlice({
    name: 'product',
    initialState: initialState,
    reducers: {
        addToCart: (state, action: PayloadAction) => {
            if(typeof action.payload === "object"){
                state.cartItems.push(action.payload);
            }
        },
        removeItem: (state, action: PayloadAction<number>) => {
            state.cartItems = state.cartItems.filter((item: {id: number}) => item.id !== action.payload);
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchProductList.fulfilled, (state, action) => {
            state.isLoading = false;
            state.prdList = action.payload;
        }).addCase(fetchProductList.pending, (state) => {
            state.isLoading = true;
        }).addCase(fetchProductList.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = action.payload;
        });
    }
});

export const { addToCart, removeItem } = productSlice.actions;
export default productSlice.reducer;