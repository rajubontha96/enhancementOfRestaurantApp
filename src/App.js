import {BrowserRouter, Switch, Route, Redirect} from 'react-router-dom'
import {CartProvider} from './context/CartContext'
import Home from './Components/Home'
import Cart from './Components/Cart'
import Login from './Components/Login'
import ProtectedRoute from './Components/ProtectedRoute'
import './App.css'
import './Components/styles.css'

const App = () => (
  <CartProvider>
    <BrowserRouter>
      <Switch>
        <Route exact path="/login" component={Login} />
        <ProtectedRoute exact path="/" component={Home} />
        <ProtectedRoute exact path="/cart" component={Cart} />
        <Redirect to="/login" />
      </Switch>
    </BrowserRouter>
  </CartProvider>
)

export default App
