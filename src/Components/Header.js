const Header = ({cartCount, restaurantName = 'Restaurant'}) => (
  <header className="header">
    <h1>{restaurantName}</h1> {/* CHANGED */}
    <div className="orders">
      <p>My Orders</p>
      <div className="cart">
        <span role="img" aria-label="cart">
          🛒
        </span>
        <span>{cartCount}</span>
      </div>
    </div>
  </header>
)

export default Header
