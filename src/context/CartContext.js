import {createContext, useState} from 'react'

const CartContext = createContext({
  cartList: [],
  addCartItem: () => {},
  removeCartItem: () => {},
  removeAllCartItems: () => {},
  incrementCartItemQuantity: () => {},
  decrementCartItemQuantity: () => {},
})

export const CartProvider = ({children}) => {
  const [cartList, setCartList] = useState([])

  const addCartItem = (dish, qty = 1) => {
    if (!dish || qty <= 0) return
    const exists = cartList.find(each => each.dish_id === dish.dish_id)
    if (exists) {
      // Same dish: update quantity only, do NOT add a new line item
      setCartList(prev =>
        prev.map(each =>
          each.dish_id === dish.dish_id
            ? {...each, quantity: each.quantity + qty}
            : each,
        ),
      )
    } else {
      // New dish: add as a new line (this should increase unique count by 1)
      setCartList(prev => [...prev, {...dish, quantity: qty}])
    }
  }

  const removeCartItem = dishId => {
    setCartList(prev => prev.filter(each => each.dish_id !== dishId))
  }

  const removeAllCartItems = () => {
    setCartList([])
  }

  const incrementCartItemQuantity = dishId => {
    setCartList(prev =>
      prev.map(each =>
        each.dish_id === dishId ? {...each, quantity: each.quantity + 1} : each,
      ),
    )
  }

  const decrementCartItemQuantity = dishId => {
    setCartList(prev =>
      prev
        .map(each =>
          each.dish_id === dishId
            ? {...each, quantity: each.quantity - 1}
            : each,
        )
        .filter(each => each.quantity > 0),
    )
  }

  return (
    <CartContext.Provider
      value={{
        cartList,
        addCartItem,
        removeCartItem,
        removeAllCartItems,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartContext
