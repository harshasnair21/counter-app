import React from "react";
import { Link } from "react-router-dom";
import "./index.css";
const Menu = () => {
  return (
    <div className="menu-container  flex-row d-flex align-items-center justify-content-center  p-3 bg-light">
      <nav className="navbar navbar-expand-lg navbar-expand-md fs-5 text-decoration-none d-flex gap-4 align-items-center justify-content-between">
        <button
          className="navbar-toggler ms-auto"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/use_state">
                useState
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/use_reducer">
                useReducer
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/rtk">
                RTK
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Menu;
