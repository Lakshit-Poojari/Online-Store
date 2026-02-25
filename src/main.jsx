
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { AppProvider } from './Context/ProductContext.jsx';
import { CurrencyProvider } from './Context/CurrencyContext.jsx';
import { FilterContextProvider } from './Context/FilterContext.jsx';
import { CartProvider } from './Context/CartContext.jsx';
import { Auth0Provider } from '@auth0/auth0-react';

createRoot(document.getElementById('root')).render(
  <Auth0Provider
      domain="dev-b20tq5xqtqv10yi3.us.auth0.com"
      clientId="iXke3ZvsxZzMSbIKpDqAXLt7GA7uNBku"
      authorizationParams={{
        redirect_uri: window.location.origin
      }}
    >
    <CurrencyProvider>
      <AppProvider>
        <FilterContextProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </FilterContextProvider>
      </AppProvider>
    </CurrencyProvider>
  </Auth0Provider>
)
