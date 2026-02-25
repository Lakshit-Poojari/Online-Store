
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
      domain={import.meta.env.VITE_AUTH0_DOMAIN}
  clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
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
