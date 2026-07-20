import { useState } from "react";
import { Link } from "react-router-dom";
import foodfusion from "../assets/foodfusion.png";
import amala from "../assets/amala.jpeg";
import egusi from "../assets/egusi.jpeg";
import jollofRice from "../assets/jollof rice.jpeg";
import spaghetti from "../assets/spaghetti.jpeg";
import zobo from "../assets/zobo.jpeg";
import kunu from "../assets/kunu.jpeg";
import orangeJuice from "../assets/orange juice.jpeg";

const menuItems = [
  { id: 1, name: "Amala and Ewedu", img: amala },
  { id: 2, name: "Semo and Egusi", img: egusi },
  { id: 3, name: "Jollof Rice", img: jollofRice },
  { id: 4, name: "Spaghetti", img: spaghetti },
  { id: 5, name: "Zobo", img: zobo },
  { id: 6, name: "Kunu", img: kunu },
  { id: 7, name: "Orange Juice", img: orangeJuice },
];

const contacts = [
  { id: "1", name: "Facebook", icon: "fa-brands fa-facebook", href: "" },
  { id: "2", name: "Instagram", icon: "fa-brands fa-instagram", href: "" },
  { id: "3", name: "X", icon: "fa-brands fa-twitter", href: "" },
  { id: "4", name: "WhatsApp", icon: "fa-brands fa-whatsapp", href: "" },
  { id: "5", name: "TikTok", icon: "fa-brands fa-tiktok", href: "" },
];

const services = [
  { id: "1", name: "Food Delivery" },
  { id: "2", name: "Pickup Orders" },
  { id: "3", name: "Catering Services" },
  { id: "4", name: "Event Space Rentals" },
  { id: "5", name: "Online Ordering" },
  { id: "6", name: "Meal Kits" },
  { id: "7", name: "Subscription Services" },
  { id: "8", name: "Food Product Sales" },
  { id: "9", name: "Merchandise Sales" },
  { id: "10", name: "Cooking Classes" },
  { id: "11", name: "Food Tasting" },
  { id: "12", name: "Pop-up Events" },
  { id: "13", name: "Corporate Catering" },
  { id: "14", name: "Employee Meals" },
  { id: "15", name: "Food Truck Services" },
  { id: "16", name: "Partnerships" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header>
        <div className="header__icons">
          <div className="header__logo">
            <Link to="/">
              <img src={foodfusion} alt="Food Fusion" className="header__image" />
            </Link>
          </div>
          <div className="header__btn--container">
            <button
              id="menu-toggle"
              className="button"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>

        <nav>
          <div className={`header__nav${menuOpen ? " show-links" : ""}`}>
            <Link to="/" className="header__nav--link active">
              <div className="header__nav--item">home</div>
            </Link>
            <a href="#services__container" className="header__nav--link">
              <div className="header__nav--item">services</div>
            </a>
            <a href="#contact__container" className="header__nav--link">
              <div className="header__nav--item">contact</div>
            </a>
            <Link to="/login" className="header__nav--link">
              <div className="header__nav--item">log in</div>
            </Link>
          </div>
        </nav>
      </header>

      <div className="site__container">
        <main>
          <div className="hero__container">
            <h1>FOOD FUSION</h1>
            <div className="gold-divider"></div>
            <p className="hero__text">
              We deliver the taste your taste buds crave. A meal with us leaves
              a remarkable experience and keeps you coming back for more.
              Food Fusion is more than a restaurant — it is a place for the soul.
            </p>
            <div className="hero__buttons--container">
              <div className="hero__button">
                <Link to="/signin">
                  <button type="button" className="button button--primary">
                    Create Account
                  </button>
                </Link>
              </div>
              <div className="hero__button">
                <Link to="/login">
                  <button type="button" className="button">
                    Sign In
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="images__container">
            {menuItems.map((item) => (
              <div className="image" key={item.id}>
                <img src={item.img} alt={item.name} />
                <p>{item.name}</p>
              </div>
            ))}
          </div>
        </main>

        <footer>
          <div id="services__container">
            <small>
              <h2>Services</h2>
              <p className="services__hero">
                With lasting taste we satisfy not just your hunger — we give you
                an impression of what ingredients hold that you have never
                imagined. Find below what we bring to your door.
              </p>
              <div className="service__items">
                <ul>
                  {services.map((s) => (
                    <li key={s.id}>{s.name}</li>
                  ))}
                </ul>
              </div>
            </small>
          </div>

          <div id="contact__container">
            <small>
              <h2>Contact</h2>
              <p className="contact__hero">Reach us on all platforms</p>
              <ul className="contact__socials--container">
                {contacts.map((c) => (
                  <a key={c.id} href={c.href}>
                    <li className="contact">
                      <i className={c.icon}></i> {c.name}
                    </li>
                  </a>
                ))}
              </ul>
            </small>
          </div>
        </footer>
      </div>
    </>
  );
}
