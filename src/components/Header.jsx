import React from 'react'
import {Link} from 'react-router-dom';
export  function Header() {
  return (
    <>
      <header data-bs-theme="dark">
        <nav className="navbar navbar-expand-md navbar-dark p-3  bg-dark">
          <div className="container-fluid">
      
            <a className="navbar-brand" href="#">
              Carousel
            </a>
      
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarCollapse"
              aria-controls="navbarCollapse"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
      
            <div className="collapse navbar-collapse" id="navbarCollapse">
              <ul className="navbar-nav me-auto mb-2 mb-md-0">
      {/* Home */}
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to='/Home' >
                    Home
                  </Link>
                </li>
      {/* products */}
                <li className="nav-item">
                  <Link className="nav-link" to='/products'>
                    Products
                  </Link>
                </li>
      {/* card */}
                <li className="nav-item">
                  <Link className="nav-link" to='/card'>
                   Card
                  </Link>
                </li>
                
                {/* userform */}

                <li className="nav-item">
                  <Link className="nav-link"to='/'>
                  Dashboard
                  </Link>
                </li>
      
              </ul>
      
              <form className="d-flex" role="search">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                />
                <button className="btn btn-outline-success" type="submit">
                  Search
                </button>
              </form>
      
            </div>
          </div>
        </nav>
      </header>

    </>
  )
}
export default Header;
