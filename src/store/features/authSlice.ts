import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { TLoginform } from "../../utils/type";
const initialState={
  isError: null,  
  isLoading:true,
  token:localStorage.getItem("authToken")|| null,
  authList: null
}
 
export const fetchLoginList = createAsyncThunk('user/auth', async(payload: TLoginform)=>{
try{
    const responseObject = await axios.post('http://localhost:8000/api/users/login',payload)
   //console.log(responseObject?.data?.jwtToken);
   localStorage.setItem('authToken', responseObject?.data?.jwtToken);
   localStorage.setItem("userData", JSON.stringify(responseObject?.data?.userdata));
    return responseObject?.data;   
}catch(error){    
    {  //console.log(error?.response?.data, "dcxcxcx");
      return rejectWithValue(error.response?.data?.message || "Login failed");
   
        
    }    
}
});

export const logout = createAsyncThunk("user/logout", async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    return true; // Returning a value to trigger `fulfilled`
  });
 

const loginslice = createSlice({
name:"login",
initialState:{
  authList: null,
  isLoading: false,
  isError: null,
},
reducers:{},
extraReducers(builder) {
    builder.addCase(fetchLoginList.fulfilled,(state, action)=>{
    state.isLoading= false;
    state.authList= action.payload;
    state.isError = null;    
}).addCase(fetchLoginList.pending,(state)=>{
    state.isLoading=true;
    state.isError = null;
}).addCase(fetchLoginList.rejected,(state, action)=>{  
  console.log("Rejected action:", action); 
    state.isLoading=false;    
    state.isError = action.payload || "An error occurred"; 
}) .addCase(logout.fulfilled, (state) => {    
    state.token = null;
    state.authList = null;
    state.isError = "";
    state.isLoading = false;
  });   
},
}); 

export default loginslice.reducer;