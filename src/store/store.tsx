import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./features/homeSlice";
import  categoriesSlice  from "./features/categoriesSlice";
import authSlice from "./features/authSlice";


const store = configureStore({
    reducer: {
        productSlice: productSlice,
        categoriesSlice:categoriesSlice,
        authSlice:authSlice
    }
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;

export default store;