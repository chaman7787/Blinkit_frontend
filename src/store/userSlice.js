import { createSlice } from "@reduxjs/toolkit";

const initialValue ={
  _id : "",
  name :"",
  email:"",
  avatar : "",
  mobile : "",
  verfy_email : "",
  status :"",
  address_details :"",
  shopping_cart : "",
  orderHistory : "",
  role : "",


}

const userSlice = createSlice({
  name :'user',
  initialState: initialValue,
  reducers :{
    setUserDetails:(state,Payload)=>{
       state._id = action.payload?._id
      state.name = action.payload?.name
      state.email = action.payload?.email
      state.avatar = action.payload?.avatar
      state.mobile = action.payload?.mobile
      state.verify.email = action.payload?.verfy_email
      state.status = action.payload?.status
      state.address_details = action.payload?.address_details
      state.shopping_cart = action.payload?.shopping_cart
      state.orderHistory = action.payload?.orderHistory
      state.role = action.payload?.role 
     
    }
  }
})

export const {setUserDetails} = userSlice.actions

export default userSlice.reducer