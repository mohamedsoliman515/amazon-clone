import { Routes, Route } from "react-router-dom";

import "./App.css";
import { Suspense, lazy, useEffect } from "react";
import { NotFoundPage } from "./components/pages";

import { useAuth } from "./components/context/GlobalState";
import { auth } from "./firebase";
// Lazy load pages
const MainLayout = lazy(() => import("./components/layouts/MainLayout"));
const Home = lazy(() => import("./components/pages/Home/Home"));
const Login = lazy(() => import("./components/pages/Login/Login"));
const Checkout = lazy(() => import("./components/pages/Checkout/CheckoutPage"));
const Payment = lazy(() => import("./components/pages/Payment/Payment"));
const Orders = lazy(() => import("./components/pages/orders/Orders"));
//  Stripe imports
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
// Load Stripe public key
const stripePromise = loadStripe("pk_test_12345...");

function App() {
  const { dispatch } = useAuth();
  useEffect(() => {
    auth.onAuthStateChanged((authUser) => {
      if (authUser) {
        dispatch({
          type: "SET_USER",
          user: authUser,
        });
      } else {
        dispatch({
          type: "SET_USER",
          user: null,
        });
      }
    });
  }, [dispatch]);

  return (
    <div className="app">
      <Suspense fallback={<div>Loading app app app...</div>}>
        <Routes>
          {/* Main Layout with children */}
          <Route
            path="/"
            element={
              <Suspense fallback={<div>Loading MainLayout ...</div>}>
                <MainLayout />
              </Suspense>
            }
          >
            <Route
              index
              element={
                <Suspense fallback={<div>Loading home...</div>}>
                  <Home />
                </Suspense>
              }
            />
            <Route
              path="/checkout"
              element={
                <Suspense fallback={<div>Loading checkout...</div>}>
                  <Checkout />
                </Suspense>
              }
            />
            <Route
              path="/payment"
              element={
                <Suspense fallback={<div>Loading payment...</div>}>
                  <Elements stripe={stripePromise}>
                    <Payment />
                  </Elements>
                </Suspense>
              }
            />
            <Route
              path="/orders"
              element={
                <Suspense fallback={<div>Loading login...</div>}>
                  <Orders />
                </Suspense>
              }
            />
          </Route>
          {/* Main Layout with children */}

          <Route
            path="/login"
            element={
              <Suspense fallback={<div>Loading login...</div>}>
                <Login />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<div>Loading page...</div>}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
