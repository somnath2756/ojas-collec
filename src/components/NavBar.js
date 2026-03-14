import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="nav-container">

      <div className="brand-group">
        <div className="logo-box" style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }}
>
            <img
                src="/img/logo.png"
                alt="Ojas Logo"
                style={{
                    width: "38px",
                    height: "46px",
                    borderRadius: "2px",
                    transition: "transform 0.3s ease"
                }}
            />    
        </div>

        <span className="brand-name">Ojas Collection</span>
      </div>

      <nav className="nav-menu">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Collections
        </NavLink>

        <NavLink
          to="/shop"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Shop Now
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          About Us
        </NavLink>

        <NavLink
          to="/inventory"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Inventory
        </NavLink>

        <NavLink
          to="/ManagerDashboard"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Manager Dashboard
        </NavLink>

        <NavLink
          to="/ManagerLogin"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Manager Login
        </NavLink>

        <NavLink
          to="/admin"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Admin
        </NavLink>


      </nav>

      <button className="contact-button">Contact Us</button>

    </header>
  );
}

export default Navbar;