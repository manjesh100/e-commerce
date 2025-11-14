import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
 const initialState = {
    isError:'',
    isLoading:true,
    categoriesList:[]
}

export const fetchCategoriesList = createAsyncThunk('products/categories', async()=>
    {
        try{
             const responseObject = await axios.get('https://dummyjson.com/products/categories?limit=10'); 
               // console.log(responseObject.data);
             return responseObject.data;
            }catch(error){
                if(error instanceof Error)
                    { 
                        console.log(error.message);
                    }  
        }
    }); 
const categoriesSlice = createSlice({
name:'categories',
initialState:initialState,
reducers:{},
extraReducers:(builder)=>{
    builder.addCase(fetchCategoriesList.fulfilled,(state, action)=>{
        state.isLoading=false;
        state.categoriesList = action.payload;
    }).addCase(fetchCategoriesList.pending,(state)=>{
        state.isLoading = true;
    }).addCase(fetchCategoriesList.rejected,(state, action)=>{
        state.isLoading = false;
        state.isError= action.payload;
    });
}
});
export default categoriesSlice.reducer;    

 