import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../components/logo"
import amala from "../assets/amala.jpeg";
import egusi from "../assets/egusi.jpeg";
import jollofRice from "../assets/jollof rice.jpeg";
import spaghetti from "../assets/spaghetti.jpeg";
import zobo from "../assets/zobo.jpeg";
import kunu from "../assets/kunu.jpeg";
import orangeJuice from "../assets/orange juice.jpeg";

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

const featured = [
  {
    img: amala,
    name: "Amala & Ewedu",
    desc: "A soulful classic — soft amala paired with silky ewedu and rich stew. The kind of meal that feels like home.",
  },
  {
    img: jollofRice,
    name: "Jollof Rice",
    desc: "Party jollof, perfected. Smoky, rich and deeply seasoned — every grain tells a story.",
  },
  {
    img: spaghetti,
    name: "Spaghetti",
    desc: "Nigerian-style spaghetti with bold tomato sauce and tender protein. Comfort food, elevated.",
  },
];

const steps = [
  {
    num: "01",
    title: "Create an Account",
    desc: "Sign up in seconds. No unnecessary details, just your name, email and you're in.",
  },
  {
    num: "02",
    title: "Browse the Menu",
    desc: "Explore our full menu of food and drinks. Filter by category, search by name.",
  },
  {
    num: "03",
    title: "Place Your Order",
    desc: "Add to cart, review your order and place it. We'll take it from there.",
  },
];

const filmStrip = [
  amala,
  egusi,
  jollofRice,
  spaghetti,
  zobo,
  kunu,
  orangeJuice,
  amala,
  egusi,
  jollofRice,
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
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
            <Link to="/" className="header__nav--link active">
              <div className="header__nav--item">Home</div>
            </Link>
            <a href="#services__container" className="header__nav--link">
              <div className="header__nav--item">Services</div>
            </a>
            <a href="#contact__container" className="header__nav--link">
              <div className="header__nav--item">Contact</div>
            </a>
            <Link to="/login" className="header__nav--link">
              <div className="header__nav--item">Log in</div>
            </Link>
          </div>
        </nav>
      </header>

      {/* ── HERO ── */}
      <section className="lp__hero">
        <div className="lp__hero--glow"></div>
        <motion.div
          className="lp__hero--content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="lp__eyebrow">Premium Nigerian Cuisine</p>
          <h1 className="lp__title">
            Where Every Meal
            <br />
            Tells a Story
          </h1>
          <div className="gold-divider"></div>
          <p className="lp__subtitle">
            From our kitchen to your door — Food Fusion delivers the taste your
            taste buds crave. Bold flavours, real ingredients, unforgettable
            meals.
          </p>
          <div className="lp__hero--actions">
            <Link to="/signin">
              <button className="button button--primary lp__cta">
                Order Now
              </button>
            </Link>
            <a href="#lp__story">
              <button className="button lp__cta">See the Menu ↓</button>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="lp__hero--images"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="lp__hero--img-main">
            <img src={amala} alt="Amala and Ewedu" />
          </div>
          <div className="lp__hero--img-stack">
            <img src={jollofRice} alt="Jollof Rice" />
            <img src={zobo} alt="Zobo" />
          </div>
        </motion.div>
      </section>

      {/* ── STORY SECTION ── */}
      <section className="lp__story" id="lp__story">
        <div className="lp__story--image">
          <img src={egusi} alt="Semo and Egusi" />
          <div className="lp__story--overlay">
            <p className="lp__story--quote">
              "Food is not just fuel.
              <br />
              It is memory, culture, and love."
            </p>
          </div>
        </div>
        <motion.div
          className="lp__story--text"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="lp__eyebrow">Our Story</p>
          <h2>
            From Our Kitchen
            <br />
            To Your Table
          </h2>
          <div className="gold-divider" style={{ margin: "1rem 0" }}></div>
          <p className="lp__story--body">
            Food Fusion was born from a simple belief — that great Nigerian food
            deserves a great experience. We combine the warmth of home cooking
            with the convenience of modern ordering, so you can enjoy the meals
            you love without the wait.
          </p>
          <p className="lp__story--body" style={{ marginTop: "1rem" }}>
            Every dish on our menu is prepared with care, using fresh
            ingredients and recipes passed down through generations. This is not
            just food. This is Food Fusion.
          </p>
          <Link
            to="/signin"
            style={{ marginTop: "2rem", display: "inline-block" }}
          >
            <button className="button button--primary">Join Us Today</button>
          </Link>
        </motion.div>
      </section>

      {/* ── FEATURED DISHES ── */}
      <section className="lp__featured">
        <div className="lp__section--header">
          <p className="lp__eyebrow">On the Menu</p>
          <h2>A Few of Our Finest</h2>
          <div className="gold-divider"></div>
        </div>
        <div className="lp__featured--grid">
          {featured.map((item, i) => (
            <motion.div
              key={i}
              className="lp__featured--card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="lp__featured--img">
                <img src={item.img} alt={item.name} />
              </div>
              <div className="lp__featured--info">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="lp__how">
        <div className="lp__section--header">
          <p className="lp__eyebrow">Simple Process</p>
          <h2>How It Works</h2>
          <div className="gold-divider"></div>
        </div>
        <div className="lp__how--grid">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="lp__how--step"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <span className="lp__how--num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FILM STRIP ── */}
      <section className="lp__strip">
        <div className="lp__strip--track">
          {filmStrip.map((img, i) => (
            <div key={i} className="lp__strip--item">
              <img src={img} alt="dish" />
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="lp__cta-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="lp__eyebrow">Ready to Eat?</p>
          <h2 className="lp__cta-title">
            Your Next Favourite Meal
            <br />
            is One Click Away
          </h2>
          <div className="gold-divider"></div>
          <p className="lp__cta-body">
            Join Food Fusion today and experience Nigerian cuisine like never
            before. Sign up free, browse the menu and place your first order in
            minutes.
          </p>
          <div className="lp__cta-actions">
            <Link to="/signin">
              <button className="button button--primary lp__cta">
                Create Account
              </button>
            </Link>
            <Link to="/login">
              <button className="button lp__cta">Sign In</button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <div className="site__container">
        <footer>
          <div id="services__container">
            <small>
              <h2>Services</h2>
              <p className="services__hero">
                With lasting taste we satisfy not just your hunger — we bring
                the richness of Nigerian cuisine straight to your door.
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
