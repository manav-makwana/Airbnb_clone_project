import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "../context/store.js";

// pages
import Home from "./Pages/Home/Home.jsx";
import Listing from "./Pages/Listing/Listing.jsx";
import Show from "./Pages/show/Show.jsx";
import AddForm from "./Pages/AddForm/AddForm.jsx";
import EditForm from "./Pages/EditForm/EditForm.jsx";
import { AuthLayout } from "./components/index.js";
import Signup from "./Pages/SignupForm/Signup.jsx";
import Login from "./Pages/LoginForm/Login.jsx";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<Home />} />
            <Route path="listings" element={<Listing />} />
            <Route path="addlisting" element={<AddForm />} />
            <Route path="show/:id" element={<Show />} />
            <Route path="edit/:id" element={<EditForm />} />
            <Route path="auth" element={<AuthLayout />}>
              <Route path="signup" element={<Signup />} />
              <Route path="login" element={<Login />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </PersistGate>
  </Provider>,
);
