import {useContext} from 'react'
import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import CartContext from '../context/CartContext'

const Header = ({restaurantName = 'Restaurant', history}) => {
  const {cartList} = useContext(CartContext)
  const uniqueCount = cartList.length

  const onLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const goToCart = () => {
    history.push('/cart')
  }

  return (
    <header className="header">
      <Link to="/" style={{textDecoration: 'none', color: 'inherit'}}>
        <h1>{restaurantName}</h1>
      </Link>

      <div className="orders">
        <p>My Orders</p>

        {/* IMPORTANT: expose data-testid="cart" for the tests */}
        <button
          type="button"
          role="button"
          onClick={goToCart}
          aria-label="cart"
          data-testid="cart"
        >
          🛒
        </button>

        {/* Count appears immediately after the cart button, as tests expect */}
        <span>{uniqueCount}</span>

        <button type="button" role="button" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  )
}

export default withRouter(Header)
