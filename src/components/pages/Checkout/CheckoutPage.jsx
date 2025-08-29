import { useNavigate } from "react-router-dom";
import { checkoutImage } from "../../../assets";
import { useAuth } from "../../context/GlobalState";
import { CheckoutProduct, Subtotal } from "../../eCommerce";
import "./CheckoutPage.css";
const CheckoutPage = () => {
  const { user, basket } = useAuth();

  //i add this  navigate because checkout is empty
const navigate=useNavigate()
if (!basket.length) {
  navigate("/")
}
// 
  return (
    <div className="checkout">
      <div className="checkout-left">
        <img className="checkout-ad" src={checkoutImage} />
        <div>
          <h3>Hello, {user?.email|| "You should have an Account "}</h3>
          <h2 className="checkout-title">Your shopping Basket</h2>
          {basket.length > 0 ? (
            basket.map((item) => (
              <CheckoutProduct
                key={item.id}
                id={item.id}
                title={item.title}
                image={item.image}
                price={item.price}
                rating={item.rating}
              />
            ))
          ) : (
            <p>
              You have no items in your basket.To buy one or more
              items,click"Add to basket".
            </p>
          )}
        </div>
      </div>
      {basket.length > 0 || user && (
        <div className="checkout-right">
          <Subtotal />
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
