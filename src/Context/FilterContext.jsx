import { createContext, useContext, useReducer } from "react";
import { useProductContext } from "./ProductContext";
import FilterReducer from "../Reducer/FilterReducer";
import { useEffect } from "react";

const FilterContext = createContext();

const InitialState = {
    Filter_Products : [],
    All_Products :[],
    Grid_View : true,
    Sorting_Value: "lowest",
    Filters : {
        text : "",
        category: "All",
        Company: "All",
        MaxPrice : 0,
        MinPrice :0,
        price :0,
    }
}

const FilterContextProvider = ({children}) => {
    const {Products} = useProductContext()

    const [state, dispatch] = useReducer(FilterReducer, InitialState )


    // make products look in grid 
    const setgridview = () => {
        return dispatch({type: "SET_GRID_VIEW"})
    }

    // make products look in list 
    const setlistview = () => {
        return dispatch({type: "SET_LIST_VIEW"})
    }

    // function of sorting product from dromdown
    const sorting = (e) => {
        let User_Value =e.target.value;
        dispatch({type: "GET_SORT_VALUE", payload:User_Value });
    };

    const clearfilter = () =>{
        dispatch({type:"CLEAR_FILTER"})
    }

    const search = (e) => {
        let name = e.target.name;
        let value = e.target.value;

        return dispatch({type:"UPDATE_FILTER_VALUE", payload: {name,value}})
    }

    // sort product according to price or name
    useEffect(() => {
        dispatch({type:"FILTER_PRODUCT"})
        dispatch({type:"SORTING_PRODUCTS"})
    }, [Products , state.Sorting_Value , state.Filters]);

    // load unfiltered and filtered product
    useEffect(() => {
      dispatch({type:"LOAD_FILTER_PRODUCT", payload:Products})    
    }, [Products])
    
    return <FilterContext.Provider value={{...state, setgridview, setlistview, sorting, search, clearfilter}}>{children}</FilterContext.Provider>
}

const useFilterContext = () => {
    return useContext(FilterContext)
}

export {FilterContext, FilterContextProvider, useFilterContext}