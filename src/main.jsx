import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'

// Router setup
import { RouterProvider } from "react-router/dom";
import { router } from "./router";

// Store set up
import { Provider } from 'react-redux'
import { store } from './store';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
