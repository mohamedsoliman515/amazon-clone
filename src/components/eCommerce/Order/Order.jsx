
import moment from "moment";
import {CheckoutProduct} from "../";
import { NumericFormat } from "react-number-format";
import "./Order.css";

const Order = ({ order }) => {
  return (
    <div className="order">
      <h2>Order</h2>
      <p>{moment.unix(order.data.created).format("MMMM DD YYYY h:mma")}</p>
      <p className="order-id">
        <small>{order.id}</small>
      </p>

      {order.data.basket?.map((item) => (
        <CheckoutProduct
          key={item.id}
          id={item.id}
          title={item.title}
          image={item.image}
          price={item.price}
          rating={item.rating}
          hiddenButton
        />
      ))}

      <NumericFormat
        value={order.data.amount / 100} // 👈 Stripe sends amount in cents, so divide by 100
        displayType="text"
        thousandSeparator
        prefix="$"
        decimalScale={2}
        renderText={(value) => (
          <h3 className="order-total">Order Total: {value}</h3>
        )}
      />
    </div>
  );
};

export default Order;
