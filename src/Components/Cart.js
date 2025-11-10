import {useContext} from 'react'
import Header from './Header'
import CartContext from '../context/CartContext'

const Cart = () => {
  const {
    cartList,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
    removeCartItem,
    removeAllCartItems,
  } = useContext(CartContext)

  if (cartList.length === 0) {
    return (
      <>
        <Header restaurantName="Restaurant" />
        <div className="empty-cart">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
            alt="cart empty"
          />
          <p>Your cart is empty</p>
        </div>
      </>
    )
  }

  return (
    <>
      <Header restaurantName="Restaurant" />
      <div className="cart-container">
        {/* Remove All button */}
        <button type="button" role="button" onClick={removeAllCartItems}>
          Remove All
        </button>

        {cartList.map(item => (
          <div key={item.dish_id} className="cart-item">
            <img src={item.dish_image} alt={item.dish_name} />
            <h1>{item.dish_name}</h1>

            <div className="counter">
              <button
                role="button"
                type="button"
                onClick={() => decrementCartItemQuantity(item.dish_id)}
              >
                -
              </button>
              <p className="qty-count">{item.quantity}</p>
              <button
                role="button"
                type="button"
                onClick={() => incrementCartItemQuantity(item.dish_id)}
              >
                +
              </button>
            </div>

            <p className="dish-price">
              {item.dish_currency}{' '}
              {(item.dish_price * item.quantity).toFixed(2)}
            </p>

            <button
              type="button"
              role="button"
              onClick={() => removeCartItem(item.dish_id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

export default Cart
