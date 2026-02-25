const ProductReducer = (state, action) =>{
    switch (action.type) {
        case "SET_LOADING":
            return{
                ...state,
                Loading:true,
            }

        case "SET_PRODUCTS":
            const FeaturedProduct = action.payload.filter((product) => {
                    return product.featured === true
                })

            return{
                ...state,
                Loading:false,
                Products : action.payload,
                FeaturedProduct : FeaturedProduct,
            }
        
        case "SET_ERROR":
            return{
                ...state,
                Loading:false,
                Error:true,
            }

        case "SET_SINGLE_LOADING":
            return{
                ...state,
                SingleLoading:true,
            }

        case "SET_SINGLE_PRODUCT":

            return{
                ...state,
                SingleLoading:false,
                SingleProduct : action.payload,
            }
        
        case "SET_ERROR":
            return{
                ...state,
                SingleLoading:false,
                Error:true,
            }
    
        default:
            return state;
    }

}

export default ProductReducer