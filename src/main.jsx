import { createRoot } from 'react-dom/client'
import './index.css'
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import store from "./redux/store.js";
import { ClerkProvider } from "@clerk/clerk-react";



// for sign in and sign up
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error('Add your Clerk Publishable Key to the .env file')
}


import App from './App.jsx';
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter>
      <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
        <App />
      </ClerkProvider>
    </BrowserRouter>
  </Provider>
);
