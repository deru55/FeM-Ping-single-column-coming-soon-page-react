import NotifyForm from "./components/NotifyForm/NotifyForm";
import logo from "./assets/images/logo.svg";
import dashboard from "./assets/images/illustration-dashboard.png";

import "./App.css";

const SOCIAL_LIST = [
  {
    iconName: "Facebook",
    url: "#",
    iconClass: "fa-brands fa-facebook-f",
  },
  {
    iconName: "Twitter",
    url: "#",
    iconClass: "fa-brands fa-twitter",
  },
  {
    iconName: "Instagram",
    url: "#",
    iconClass: "fa-brands fa-instagram",
  },
];

function App() {
  return (
    <>
      <header className="header">
        <img src={logo} alt="Ping" className="header__logo" />
      </header>

      <main>
        <section className="hero">
          <h1 className="hero__title">
            We are launching <span className="hero__title-highlight">soon!</span>
          </h1>

          <p className="hero__description">Subscribe and get notified</p>

          <NotifyForm />
        </section>

        <section className="dashboard">
          <img src={dashboard} alt="" className="dashboard__image" />
        </section>
      </main>

      <footer className="footer">
        <ul className="social-list">
          {SOCIAL_LIST.map((item) => (
            <li className="social-list__item" key={item.iconName}>
              <a href={item.url} className="social-list__link" aria-label={item.iconName}>
                <i className={item.iconClass} aria-hidden="true"></i>
              </a>
            </li>
          ))}
        </ul>

        <p className="footer__copyright">&copy; Copyright Ping. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
