import {useEffect, useState, useContext} from 'react'
import Header from './Header'
import CategoryTabs from './CategoryTabs'
import DishItems from './DishItems'
import CartContext from '../context/CartContext'

const Home = () => {
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('')
  const [dishes, setDishes] = useState([])
  const [quantities, setQuantities] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const [restaurantName, setRestaurantName] = useState('')

  const {addCartItem} = useContext(CartContext)

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )
      const data = await response.json()
      const restaurant = data[0]
      const menuList = restaurant.table_menu_list
      setRestaurantName(restaurant.restaurant_name || '')
      setCategories(menuList)
      setActiveCategory(menuList[0].menu_category)
      setDishes(menuList[0].category_dishes)
      setIsLoading(false)
    }
    fetchData()
  }, [])

  const handleCategorySelect = categoryName => {
    setActiveCategory(categoryName)
    const category = categories.find(cat => cat.menu_category === categoryName)
    if (category) {
      setDishes(category.category_dishes)
      setQuantities({}) // reset local counters when switching category (helps tests)
    }
  }

  const handleIncrement = dishId => {
    setQuantities(prev => ({...prev, [dishId]: (prev[dishId] || 0) + 1}))
  }

  const handleDecrement = dishId => {
    setQuantities(prev => {
      const current = prev[dishId] || 0
      if (current <= 0) return prev
      return {...prev, [dishId]: current - 1}
    })
  }

  const handleAddToCart = (dish, qty) => {
    // Add the item to cart with the current quantity.
    // Repeated clicks for same dish shouldn't increase unique count in header,
    // only update that dish's quantity in cart.
    addCartItem(dish, qty)
  }

  if (isLoading) {
    return <p className="loader">Loading...</p>
  }

  return (
    <div>
      <Header restaurantName={restaurantName} />
      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={handleCategorySelect}
      />
      <DishItems
        dishes={dishes}
        quantities={quantities}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onAddToCart={handleAddToCart}
      />
    </div>
  )
}

export default Home
