const FilterReducer = (state, action) => {
    switch (action.type) {
        case "LOAD_FILTER_PRODUCT":

            let PriceArr = action.payload.map((currEle) => {
                return currEle.price
            })

            let MinPrice = Math.min(...PriceArr);
            
            let MaxPrice = PriceArr.reduce((initialValue, currVal) => 
                Math.max(initialValue, currVal),0)

            // console.log(MaxPrice);
            
            return {
                ...state,
                Filter_Products :[...action.payload],
                All_Products :[...action.payload],
                  Filters: {
    ...state.Filters,
    MaxPrice,
    MinPrice,
    price: MaxPrice,
  }
            }
        
        case "SET_GRID_VIEW":
            
            return {
                ...state,
                Grid_View: true,
            }
        
        case "SET_LIST_VIEW":
            
            
            return {
                ...state,
                Grid_View: false,
            }

        case "GET_SORT_VALUE":
            
            return {
                ...state,
                Sorting_Value: action.payload,
            };

        case "SORTING_PRODUCTS":
            let NewSortData;
            
            const{Filter_Products, Sorting_Value} = state;
            let TempSortData = [...Filter_Products];

            const sortingProduct = (a,b) => {

                if (Sorting_Value === "lowest") {
                    return a.price - b.price;
                }

                if (Sorting_Value === "highest") {
                    return b.price - a.price;
                }

                if (Sorting_Value === "a-z") {
                    return a.title.localeCompare(b.title);
                }

                if (Sorting_Value === "z-a") {
                    return b.title.localeCompare(a.title);
                }
            }

            NewSortData = TempSortData.sort(sortingProduct)
            return{
                ...state,
                Filter_Products: NewSortData,
            }

        case "UPDATE_FILTER_VALUE":

            const {name, value} = action.payload;
            
            return {
                ...state,
                Filters: {
                    ...state.Filters,
                    [name]: value,
                },
            };

        case "FILTER_PRODUCT":
            let {All_Products} = state;
            let TempFilterProduct = [...All_Products];

            const { text, category, price } = state.Filters;

            if(text){
                TempFilterProduct = TempFilterProduct.filter((CurrEle) => {
                    return CurrEle.title.toLowerCase().includes(text.toLowerCase())}
                )
            }

            if(category !== "All"){
                TempFilterProduct = TempFilterProduct.filter((CurrEle) => {
                    return CurrEle.category === category}
                )
            }

            if(price){
                TempFilterProduct = TempFilterProduct.filter((CurrEle) => {
                    return CurrEle.price <= price}
                )
            }
            return{
                ...state,
                Filter_Products: TempFilterProduct,
            };


        case "CLEAR_FILTER":

        return {
                ...state,
                Filters:{
                    ...state.Filters,
                    text : "",
                    category: "All",
                    Company: "All",
                    price: state.Filters.MaxPrice,
                }
            };

        default:
            break;
    }
};


export default FilterReducer