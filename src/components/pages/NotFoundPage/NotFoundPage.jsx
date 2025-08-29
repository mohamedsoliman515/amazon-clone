import Lottie from "lottie-react";
import animationData from "../../../assets/lottieFiles/notFound.json"
import { Link } from "react-router-dom";
const NotFoundPage = () => (
  <div
    style={{
      width: "500px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      margin: "10px auto",
    }}
  >
    <Lottie
      animationData={animationData}
      style={{ height: 300, margin: "0 auto" }}
    />
    <h2>Oops! Page Not Found</h2>
    <Link to="/" replace={true}>
      How about going back to safety ?
    </Link>
  </div>
);

export default NotFoundPage;
