import { Link } from "react-router-dom";
import { LoginLogo } from "../../../assets";
import "./Login.css";
import { useEffect, useRef, useState } from "react";
import { createUserWithEmailAndPassword ,signInWithEmailAndPassword} from "firebase/auth";
import { auth } from "../../../firebase";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // const { user } = useAuth();

  const register = (e) => {
    e.preventDefault();
    createUserWithEmailAndPassword(auth, email, password).then((auth) => {
      auth && navigate("/");
    });
  };
const signIn=(e)=>{
      e.preventDefault();
signInWithEmailAndPassword(auth, email, password).then((auth) => {
    auth && navigate("/");
  });
  
}

  const emailRef = useRef(null);

  // ✅ Focus on email input when component mounts
  useEffect(() => {
    if (emailRef.current) {
      emailRef.current.focus();
    }
  }, []);

  return (
    <div className="login">
      <Link to="/">
        <img className="login-logo" src={LoginLogo} />
      </Link>
      <div className="login-container">
        <h1>Sign In</h1>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          ref={emailRef}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="login-signInBtn" type="submit" onClick={signIn}>
          Sign In
        </button>
        <p>
          By continuing, you agree to Amazon's Fake Clone Conditions of Use and
          Privacy Notice.
        </p>
        <button className="login-registerBtn" onClick={register}>
          Create your Amazon Account
        </button>
      </div>
    </div>
  );
};

export default Login;
