import {createSlice} from '@reduxjs/toolkit'

const productSlice = createSlice({
    name:'productSlicer',
    initialState:{
        products: [],
        cartItems: JSON.parse(localStorage.getItem('cartItems')) || [],
        loading: false,
        error: null
    },
    reducers:{
        // ✅ Add this new reducer
        setProducts:(state, action) => {
            state.products = action.payload;
        },

        addCartItems:(state,action)=>{
            const itemindex = state.cartItems.findIndex((it) => it.id === action.payload.id);
            if(itemindex !== -1){
                state.cartItems[itemindex].quantity++;
            } else {
                state.cartItems.push({...action.payload, quantity:1})
            }
            localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
        },
        cartItemIncrement:(state,action)=>{
            const itemindex = state.cartItems.findIndex((it) => it.id === action.payload);
            if(itemindex !== -1){
                state.cartItems[itemindex].quantity++;
                localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
            }
        },
        cartItemDecrement:(state,action)=>{
            const itemindex = state.cartItems.findIndex((it) => it.id === action.payload);
            if(itemindex !== -1){
                state.cartItems[itemindex].quantity--;
                localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
            }
        },
        removeCartItems:(state,action)=>{
            const itemindex = state.cartItems.findIndex((it) => it.id === action.payload);
            if(itemindex !== -1){
                state.cartItems.splice(itemindex, 1);
                localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
            }
        }
    }
});

// ✅ export setProducts
export const { setProducts, addCartItems, cartItemIncrement, cartItemDecrement, removeCartItems } = productSlice.actions;
export default productSlice.reducer;