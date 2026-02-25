import { useContext, useEffect } from "react";
import { createContext } from "react";
import Data from "../../data.json"
import { useReducer } from "react";
import ProductReducer from "../Reducer/ProductReducer";

const AppContext = createContext();

const InitialState = {
  Loading : false,
  Error : false,
  Products : [],
  FeaturedProduct : [],
  SingleProduct : {},
  SingleLoading : false,
  SingleError : false,
};

const AppProvider = ({children}) =>{
  const [state, dispatch] = useReducer(ProductReducer, InitialState)

    {/*function Online_Store() {
        console.log(Products);
        */}

    // const API_URL = "https://dummyjson.com/products";
    
    async function Online_Store() {
       try {
      dispatch({ type: "SET_LOADING" });

      const Products = await Promise.resolve(Data);
      
      
      dispatch({ type: "SET_PRODUCTS", payload: Products });

    } catch (error) {
      dispatch({ type: "SET_ERROR" });
      console.error("Error:", error);
    }
    }
       
    useEffect(() => {
        Online_Store()
        }, [])

    async function getSingleProduct(){
      try {
        dispatch({ type: "SET_SINGLE_LOADING" });

        const SingleProduct =await Promise.resolve(Data);
        dispatch({ type: "SET_SINGLE_PRODUCT", payload: SingleProduct })
        
      } catch (error) {
        dispatch({ type: "SET_ERROR" });
      console.error("Error:", error);
      }
    }

    return <AppContext.Provider value ={{...state, getSingleProduct}}>               
        {children}
        </AppContext.Provider>
};

const useProductContext = () => {
    return useContext(AppContext)
}

export {AppProvider, AppContext, useProductContext}

