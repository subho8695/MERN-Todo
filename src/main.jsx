import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Todocontextprovider } from './Context/Todocontext.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './Redux/Store.jsx'
import { QueryClientProvider,QueryClient } from '@tanstack/react-query'
const queryClient = new QueryClient()
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <BrowserRouter>
        <Todocontextprovider>
          <App />
        </Todocontextprovider>
      </BrowserRouter>
    </Provider>
    </QueryClientProvider>
  </StrictMode>,
)
