import {useEffect, useState} from 'react'
import Header from './Header'
import CategoryTabs from './CategoryTabs'
import DishItems from './DishItems'

const Home = () => {
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('')
  const [dishes, setDishes] = useState([])
  const [quantities, setQuantities] = useState({})
  const [cartCount, setCartCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [restaurantName, setRestaurantName] = useState('') // NEW

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )
      const data = await response.json()
      const restaurant = data[0]
      const menuList = restaurant.table_menu_list
      setRestaurantName(restaurant.restaurant_name || '') // NEW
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
    }
  }

  const handleIncrement = dishId => {
    const updatedQuantities = {
      ...quantities,
      [dishId]: (quantities[dishId] || 0) + 1,
    }
    setQuantities(updatedQuantities)
    setCartCount(prev => prev + 1)
  }

  const handleDecrement = dishId => {
    if (quantities[dishId] > 0) {
      const updatedQuantities = {
        ...quantities,
        [dishId]: quantities[dishId] - 1,
      }
      setQuantities(updatedQuantities)
      setCartCount(prev => prev - 1)
    }
  }

  if (isLoading) {
    return <p>Loading...</p>
  }

  return (
    <div>
      <Header cartCount={cartCount} restaurantName={restaurantName} />{' '}
      {/* NEW */}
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
      />
    </div>
  )
}

export default Home
