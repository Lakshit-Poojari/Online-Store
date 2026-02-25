import { useContext } from "react";
import { useReducer } from "react";
import { createContext } from "react";
import CartReducer from "../Reducer/CartReducer";
import { useEffect } from "react";

const CartContext = createContext();

const getlocalcartdata = () =>{
    let LocalCartData = localStorage.getItem("Product_Cart");
    if (!LocalCartData) {
        return [];
    }
    else{
        return JSON.parse(LocalCartData);
    }
}

const InitialState = {
    Cart:getlocalcartdata(),
    Total_Item:"",
    Total_Amount:"",
    Shipping_Fee:1000,
}

const CartProvider = ({children}) => {
    const [state, dispatch] = useReducer(CartReducer, InitialState)
    const Addtocart = (id, Quantity, product) => {
        dispatch({type:"ADD_TO_CART", payload:{id, Quantity, product}})
    }

    const setDecrease = (id) => {
        dispatch({type:"SET_DECREMENT", payload: id})
    }

    const setIncrease = (id) => {
        dispatch({type:"SET_INCREMENT", payload: id})
    }

    const remove = (id) =>{
        dispatch({ type: "REMOVE_ITEM", payload: id})
    };

    const ClearCart = () =>{
        dispatch({ type: "CLEAR_CART"})
    }
    // add data in local storage

    useEffect(() => {
        // dispatch({type: "CART_TOTAL_ITEM"})
        // dispatch({type: "CART_TOTAL_PRICE"})
        dispatch({type: "CART_TOTAL_ITEM_PRICE"})

        localStorage.setItem("Product_Cart", JSON.stringify(state.Cart))

    }, [state.Cart])
    
    return <CartContext.Provider value={{...state, setDecrease, setIncrease, remove, Addtocart, ClearCart}}>{children}</CartContext.Provider>
};

const useCartContext = () => {
    return useContext(CartContext)
}

export{CartContext, CartProvider, useCartContext} 
