const CategoryTabs = ({categories, activeCategory, onSelectCategory}) => {
  if (!categories || categories.length === 0) {
    return null
  }

  return (
    <div className="tabs">
      {categories.map(category => (
        <button
          role="button"
          type="button"
          key={category.menu_category}
          className={activeCategory === category.menu_category ? 'active' : ''}
          onClick={() => onSelectCategory(category.menu_category)}
        >
          {category.menu_category}
        </button>
      ))}
    </div>
  )
}

export default CategoryTabs
