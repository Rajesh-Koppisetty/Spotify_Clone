import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg bg-black py-3">
      <div className="container-fluid px-4">

        
        <Link className="navbar-brand text-white fw-bold" to="/">
          Spotify
        </Link>

       
        <button
          className="navbar-toggler bg-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

       
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto gap-4">

            <li className="nav-item">
              <Link className="nav-link text-white" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/trendingSongs">
                Trending Songs
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/popularartists">
                Popular Artists
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/albums">
                Popular Albums
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Header;
