import React, { useState } from "react"
import { useNavigate } from "react-router-dom";
import {fetchLoginList} from '../../../store/features/authSlice';
import {TLoginform} from '../../../../src/utils/type';
import { useDispatch, useSelector } from "react-redux";
export default function Login() { 
  const dispatch =useDispatch();
  const navigate=useNavigate();
  const {isLoading, isError}=useSelector((state)=>state.authSlice);
  const [formData, setFormData]=useState({email:'', password:''});

const handalechange =(e)=> {
    const { name, value } = e.target;
    setFormData((prev)=>({...prev, [name]: value}));
  }
  const handaleSubmit =(e)=> {
    e.preventDefault()   
    dispatch(fetchLoginList(formData)).then((response)=>{
      if(response?.payload?.status =="sucess")
      {
        navigate("/");
      }
    }).catch((error)=>{
      console.log(error);
    })
    
  }
 
  return (
    <div>
      <div className="d-flex align-items-center justify-content-center vh-100">
        <div className="card p-4 shadow-lg" style={{ width: "350px", borderRadius: "1px" }}>
       
          <h3 className="text-center text-primary">Login</h3>
          <h3> {isError && <p style={{ color: "red" }}>{isError}</p>}</h3>
          <form onSubmit={handaleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input type="email" name="email" value={formData.email} onChange={handalechange} className="form-control" placeholder="Enter email" />
              <small className="form-text text-muted">We'll never share your email.</small>
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" name="password" value={formData.password} onChange={handalechange} className="form-control" placeholder="Enter password" />
            </div>
            <button className="btn btn-primary" type="submit">Login</button>
          </form>          
        </div>
      </div>


      </div>
  )
}
