import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BookmarkProvider } from "./context/BookmarkContext";
import { AuthProvider } from "./context/AuthContext";
import './index.css'

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <BookmarkProvider>
        <App />
      </BookmarkProvider>
    </AuthProvider>
  </React.StrictMode>
);

