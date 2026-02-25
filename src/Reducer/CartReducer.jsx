const CartReducer = (state, action) =>{
 
    switch (action.type) {

        case "ADD_TO_CART":
            let {id, Quantity, product} = action.payload;
            // console.log(product);

            let ExistingProduct = state.Cart.find((CurrItem) => 
                 CurrItem.id == id
            );
            console.log("ExistingProduct", ExistingProduct);
            
            if (ExistingProduct) {
                let UpdatedQuantity = state.Cart.map((CurrEle) => {
                    if(CurrEle.id == id){
                        let NewQuantity = CurrEle.Quantity + Quantity;

                        if (NewQuantity >= CurrEle.MaxQuantity){
                            NewQuantity = CurrEle.MaxQuantity;
                        }
                        return {
                            ...CurrEle,
                            Quantity:NewQuantity,
                        };
                    }else{
                        return CurrEle;
                    }
                });
                return {
                    ...state,
                    Cart: UpdatedQuantity,
                }
            }else{

            let CartProduct={
                id : id,
                title : product.title,
                Quantity,
                image: product.thumbnail,
                price: product.price,
                MaxQuantity: product.stock
            }
            
           return{
            ...state,
            Cart:[
                ...state.Cart,
                CartProduct,
            ],
           }
        }

        case "REMOVE_ITEM":

           let updatedcart = state.Cart.filter(
            (Currele) => Currele.id !== action.payload
           ); 
           return{
            ...state,
            Cart: updatedcart,
           }

        case "CLEAR_CART":
           return{
            ...state,
            Cart: [],
           }
           
        case "SET_DECREMENT":
            let UpdatedProduct = state.Cart.map((CurrEle) => {
                if(CurrEle.id === action.payload){
                    let DecQuantity = CurrEle.Quantity -1;

                    if (DecQuantity <= 1) {
                        DecQuantity =1
                    }

                    return {
                        ...CurrEle,
                        Quantity: DecQuantity,
                    };
                }else{
                    return CurrEle
                }
            });
            return { ...state, Cart: UpdatedProduct,};

        case "SET_INCREMENT":
            let updatedProduct = state.Cart.map((CurrEle) => {
                if(CurrEle.id === action.payload){
                    let DecQuantity = CurrEle.Quantity +1;

                    if (DecQuantity >= CurrEle.MaxQuantity) {
                        DecQuantity =CurrEle.MaxQuantity
                    }

                    return {
                        ...CurrEle,
                        Quantity: DecQuantity,
                    };
                }else{
                    return CurrEle
                }
            });
            return { ...state, Cart: updatedProduct,};


        // case "CART_TOTAL_ITEM": 
        //     let UpdatedItemVal = state.Cart.reduce((initialVal, CurrEle) => {
        //         let {Quantity} = CurrEle;

        //         initialVal = initialVal +Quantity;
        //         return initialVal;
        //     }, 0);

        //     return {
        //         ...state,
        //         Total_Item: UpdatedItemVal,
        //     };

        // case "CART_TOTAL_PRICE": 
        //     let TotalPrice = state.Cart.reduce((initialVal, CurrEle)=> {
        //         let {price, Quantity} = CurrEle;

        //         initialVal = initialVal + price * Quantity;
        //         return initialVal;
        //     }, 0);

        //     return {
        //         ...state,
        //         Total_Amount:TotalPrice,
        //     };

        case "CART_TOTAL_ITEM_PRICE":
            let  {Total_Item, Total_Amount} = state.Cart.reduce((Initial, Currele) => {
                let {price, Quantity} = Currele;

                Initial.Total_Item +=  Quantity;
                Initial.Total_Amount += price * Quantity;

                return Initial;
            }, {
                Total_Item:0,
                Total_Amount:0,
            })
            return {
                ...state,
                Total_Amount,
                Total_Item,
            };
        default:
            break;
    }

}

export default CartReducer