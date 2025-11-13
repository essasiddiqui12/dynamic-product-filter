import { useMemo, useState } from 'react'
import './App.css'

type Product = {
  id: number
  name: string
  category: string
  price: number
  image: string
}

type CartItem = {
  productId: number
  name: string
  price: number
  quantity: number
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: 'Laptop',
    category: 'Electronics',
    price: 1200,
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'T-Shirt',
    category: 'Clothing',
    price: 25,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'The Great Gatsby',
    category: 'Books',
    price: 15,
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=720&q=80',
  },
  {
    id: 4,
    name: 'Smartphone',
    category: 'Electronics',
    price: 800,
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Jeans',
    category: 'Clothing',
    price: 50,
    image:
      'https://images.unsplash.com/photo-1495121605193-b116b5b09a8e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Sapiens',
    category: 'Books',
    price: 20,
    image:
      'https://images.unsplash.com/photo-1473755504818-b72b6dfdc226?auto=format&fit=crop&w=720&q=80',
  },
]

const formatCurrency = (value: number) =>
  value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(initialProducts.map((product) => product.category)),
    )
    return ['All', ...uniqueCategories]
  }, [])

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return initialProducts
    }
    return initialProducts.filter(
      (product) => product.category === selectedCategory,
    )
  }, [selectedCategory])

  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.productId === product.id,
      )

      if (existingItem) {
        return prevItems.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [
        ...prevItems,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
        },
      ]
    })
  }

  const handleRemoveFromCart = (productId: number) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.productId !== productId),
    )
  }

  const handleClearCart = () => {
    setCartItems([])
  }

  const totalCost = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  return (
    <div className="app">
      <header className="hero">
        <h1>Dynamic Product Filter &amp; Cart</h1>
        <p>
          Browse the catalog, filter by category, and keep track of what&apos;s
          in your cart in real time.
        </p>
      </header>

      <main className="layout">
        <section className="product-panel card">
          <div className="panel-header">
            <h2>Product List</h2>
            <div className="category-tabs">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`category-tab ${
                    selectedCategory === category ? 'active' : ''
                  }`}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article key={product.id} className="product-card">
                <div className="product-thumbnail">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>
                <div className="product-details">
                  <span className="product-category-pill">
                    {product.category}
                  </span>
                  <h3>{product.name}</h3>
                  <div className="product-meta">
                    <span className="product-price">
                      {formatCurrency(product.price)}
                    </span>
                    <p className="product-note">
                      Inclusive of all taxes · Fast delivery
                    </p>
                  </div>
                </div>
                <div className="product-actions">
                  <button
                    type="button"
                    className="add-to-cart"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                  <button type="button" className="link-button subtle">
                    View details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="cart-panel card">
          <div className="panel-header">
            <h2>Shopping Cart</h2>
            {cartItems.length > 0 && (
              <button
                type="button"
                className="link-button"
                onClick={handleClearCart}
              >
                Clear all
              </button>
            )}
          </div>

          <ul className="cart-list">
            {cartItems.length === 0 ? (
              <li className="cart-empty">
                Your cart is empty. Add products to see them here.
              </li>
            ) : (
              cartItems.map((item) => (
                <li key={item.productId} className="cart-item">
                  <div>
                    <p className="cart-item-name">
                      {item.name}{' '}
                      <span className="cart-item-quantity">
                        (x{item.quantity})
                      </span>
                    </p>
                    <span className="cart-item-price">
                      {formatCurrency(item.price * item.quantity)}
                      <span>{formatCurrency(item.price)} each</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    className="link-button remove"
                    onClick={() => handleRemoveFromCart(item.productId)}
                  >
                    Remove
                  </button>
                </li>
              ))
            )}
          </ul>

          <div className="cart-summary">
            <span>Items in cart</span>
            <strong>{totalItems}</strong>
          </div>

          <div className="cart-total">
            <span>Total</span>
            <strong>{formatCurrency(totalCost)}</strong>
          </div>
        </aside>
      </main>
    </div>
  )
}

export default App
