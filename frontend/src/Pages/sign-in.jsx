import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/logo";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { motion } from "framer-motion";

const fields = [
  { id: "fname", label: "First Name", type: "text" },
  { id: "lname", label: "Last Name", type: "text" },
  { id: "email", label: "Email Address", type: "email" },
  { id: "phone", label: "Phone Number", type: "tel" },
  { id: "password", label: "Password", type: "password" },
];

export default function SignIn() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ fname: "", lname: "", email: "", phone: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await setDoc(doc(db, "users", userCredential.user.uid), {
        fname: form.fname,
        lname: form.lname,
        email: form.email,
        phone: form.phone,
        role: "client",
      });
      navigate("/login");
    } catch (err) {
      setError(err.message.includes("email-already-in-use")
        ? "An account with this email already exists."
        : "Something went wrong. Please try again.");
      console.error(err.message);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}>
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
            <Link to="/" className="header__nav--link"><div className="header__nav--item">Home</div></Link>
            <Link to="/#services__container" className="header__nav--link"><div className="header__nav--item">Services</div></Link>
            <Link to="/#contact__container" className="header__nav--link"><div className="header__nav--item">Contact</div></Link>
          </div>
        </nav>
      </header>

      <main className="form">
        <div className="form__container">
          <h2>Create Account</h2>
          <div className="gold-divider"></div>

          {error && (
            <p style={{ color: "#E74C3C", fontSize: "0.8rem", textAlign: "center", marginBottom: "1rem" }}>
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            {fields.map((field) => (
              <div className="form__group" key={field.id}>
                <input
                  type={field.type}
                  id={field.id}
                  required
                  value={form[field.id]}
                  onChange={handleChange}
                />
                <label htmlFor={field.id}>{field.label}</label>
              </div>
            ))}

            <div className="form__button">
              <button className="button" type="submit">Create Account</button>
            </div>

            <p>
              Already have an account?{" "}
              <Link to="/login" style={{ color: "var(--gold)", textDecoration: "none" }}>
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </main>
    </motion.div>
  );
}