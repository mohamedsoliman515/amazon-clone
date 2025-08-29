import { useRef } from "react";
import { Link } from "react-router-dom";
import { headerLogo } from "../../../assets";
import { searchIcon } from "../../../assets";
import { shoppingCart } from "../../../assets";
import { useAuth } from "../../context/GlobalState";
import { auth } from "../../../firebase";
import "./Header.css";
const Header = () => {
  const inputRef = useRef(null);

  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };
  const { user, basket } = useAuth();
  const handleAuthentication = () => {
    auth.signOut();
  };
  return (
    <div className="header">
      <Link to="/">
        <img className="header-logo" src={headerLogo} alt="logo-img" />
      </Link>

      <div className="header-search">
        <input className="header-searchInput" ref={inputRef} />
        <img
          className="header-searchIcon"
          src={searchIcon}
          alt="search-icon"
          onClick={handleFocus}
        />
      </div>

      <div className="header-nav">
        <Link to={!user && "/login"}>
          <div className="header-option" onClick={handleAuthentication}>
            <span className="header-optionLineOne">
              Hello {user ? user.email : "Guest"}
            </span>
            <span className="header-optionLineTwo">
              {user ? "Sign Out" : "Sign In"}
            </span>
          </div>
        </Link>

        <Link to="/orders">
          <div className="header-option">
            <span className="header-optionLineOne">Returns</span>
            <span className="header-optionLineTwo">& Orders</span>
          </div>
        </Link>

        <div className="header-option">
          <span className="header-optionLineOne">Your</span>
          <span className="header-optionLineTwo">Prime</span>
        </div>

        <Link to="/checkout">
          <div className="header-optionBasket">
            <img src={shoppingCart} />
            <span className="header-optionLineTwo header-basketCount">
              {basket?.length}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Header;
