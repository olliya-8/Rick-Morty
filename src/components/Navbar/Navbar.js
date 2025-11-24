import React from 'react'
import { NavLink,Link } from 'react-router-dom';

const Navbar = () => {
  return (
  <nav className="navbar navbar-expand-lg navbar-light bg-light">
<div className="container">
<Link className="fs-3 ubuntu navbar-brand">
        Rick & Morty <span className="text-primary">WiKi</span>
      </Linkg>
<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup">
<span className="navbar-toggler-icon"></span>
</button>
<div className="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup">
<div className="navbar-nav">
<a className="nav-link active" aria-current="page" href="#">Home</a>
<a className="nav-link" href="#">Features</a>
<a className="nav-link" href="#">Pricing</a>
<a className="nav-link disabled">Disabled</a>
</div>
</div>
</div>
</nav>

  )
}

export default Navbar;
