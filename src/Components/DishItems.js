const DishItems = ({
  dishes,
  quantities,
  onIncrement,
  onDecrement,
  onAddToCart,
}) => {
  if (!dishes || dishes.length === 0) {
    return null
  }

  return (
    <div className="dish-list">
      {dishes.map(dish => {
        const quantity = quantities[dish.dish_id] || 0

        return (
          <div key={dish.dish_id} className="dish-card">
            <div className="dish-info">
              <h1>{dish.dish_name}</h1>
              <p>
                {dish.dish_currency} {dish.dish_price}
              </p>
              <p>{dish.dish_description}</p>
              <p>{dish.dish_calories} calories</p>

              {dish.dish_Availability ? (
                <>
                  <div className="dish-controls">
                    <button
                      type="button"
                      role="button"
                      onClick={() => onDecrement(dish.dish_id)}
                    >
                      -
                    </button>
                    <p className="qty-count">{quantity}</p>
                    <button
                      type="button"
                      role="button"
                      onClick={() => onIncrement(dish.dish_id)}
                    >
                      +
                    </button>
                  </div>

                  {/* ADD TO CART only when quantity > 0 */}
                  {quantity > 0 && (
                    <button
                      type="button"
                      role="button"
                      onClick={() => onAddToCart(dish, quantity)}
                    >
                      ADD TO CART
                    </button>
                  )}
                </>
              ) : (
                <p>Not available</p>
              )}

              {dish.addonCat && dish.addonCat.length > 0 && (
                <p>Customizations available</p>
              )}
            </div>
            <img
              src={dish.dish_image}
              alt={dish.dish_name}
              className="dish-img"
            />
          </div>
        )
      })}
    </div>
  )
}

export default DishItems
