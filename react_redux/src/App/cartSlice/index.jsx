import { createSlice } from "@reduxjs/toolkit";

const initialState ={
 products:[
    {id:1,name:"Laptop",price:50000},
    {id:2,name:"Phone",price:20000},
    {id:3,name:"Camara",price:1000},
   ],
   cart:[]
}
const cartSlice =createSlice({  //1
    name:'cart',
    initialState,
    reducers:{  //2
        addToCart:(state,action)=>{
            state.cart.push(action.payload);
        },
        removeFromCart:(state,action)=>{
            state.cart =state.cart.filter(item=>item.id !== action.payload);//3
        },
        clearCart:(state)=>{
            state.cart=[];
        },
    }
});

export const{addToCart,removeFromCart,clearCart} = cartSlice.actions; //4

export default cartSlice.reducer;