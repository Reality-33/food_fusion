import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/logo";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));

      if (!userDoc.exists()) {
        setError("Account not found. Please sign up first.");
        return;
      }

      const userData = userDoc.data();

      if (userData.role !== role) {
        setError("Incorrect role selected for this account.");
        return;
      }

      localStorage.setItem(
        "user",
        JSON.stringify({
          uid: userCredential.user.uid,
          fname: userData.fname,
          lname: userData.lname,
          role: userData.role,
        }),
      );

      userData.role === "client" ? navigate("/user") : navigate("/admin");
    } catch (err) {
      setError("Invalid email or password.");
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header>
        <div className="header__icons">
           <Logo/>
          <div className="header__btn--container">
            <button className="button" onClick={() => setMenuOpen(!menuOpen)}>
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
        <nav>
          <div className={`header__nav${menuOpen ? " show-links" : ""}`}>
            <Link to="/" className="header__nav--link">
              <div className="header__nav--item">Home</div>
            </Link>
            <Link to="/#services__container" className="header__nav--link">
              <div className="header__nav--item">Services</div>
            </Link>
            <Link to="/#contact__container" className="header__nav--link">
              <div className="header__nav--item">Contact</div>
            </Link>
          </div>
        </nav>
      </header>

      <main className="form">
        <div className="form__container">
          <h2>Welcome Back</h2>
          <div className="gold-divider"></div>

          {error && (
            <p
              style={{
                color: "#E74C3C",
                fontSize: "0.8rem",
                textAlign: "center",
                marginBottom: "1rem",
              }}
            >
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form__group">
              <input
                type="email"
                id="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="email">Email Address</label>
            </div>

            <div className="form__group password">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label htmlFor="password">Password</label>
              <span
                onClick={() => {
                  setShowPassword(!showPassword);
                }}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div className="form__group">
              <select
                id="role"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="" disabled></option>
                <option value="client">Client</option>
                <option value="admin">Admin</option>
              </select>
              <label htmlFor="role">I am a</label>
            </div>

            <div className="form__button">
              <button className="button" type="submit">
                Sign In
              </button>
            </div>

            <p>Forgot your password?</p>
            <p style={{ marginTop: "0.5rem" }}>
              No account?{" "}
              <Link
                to="/signin"
                style={{ color: "var(--gold)", textDecoration: "none" }}
              >
                Create one
              </Link>
            </p>
          </form>
        </div>
      </main>
    </motion.div>
  );
}
