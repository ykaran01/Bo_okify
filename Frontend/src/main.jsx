import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { store } from './Redux/Store'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from "./auth/AuthProvider.jsx";

import "./index.css"
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <Provider store={store}>
        <App />
      </Provider>
    </AuthProvider>
  </BrowserRouter>
);

