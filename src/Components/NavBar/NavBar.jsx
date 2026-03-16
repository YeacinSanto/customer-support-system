import React from "react";

const NavBar = () => {
  return (
    <div className="navbar bg-base-100">

      
      <div className="navbar-start">
        <a className="btn btn-ghost text-xl">CS-Ticket System</a>
      </div>

      
      <div className="navbar-end">
        <ul className="menu menu-horizontal px-1 hidden lg:flex">
          <li><a>Home</a></li>
          <li><a>FAQ</a></li>
          <li><a>Changelog</a></li>
          <li><a>Blog</a></li>
          <li><a>Download</a></li>
          <li><a>Contact</a></li>
          <li className="ticket-button"><a>New Ticket</a></li>
        </ul>

        
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            ☰
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            <li><a>Home</a></li>
            <li><a>FAQ</a></li>
            <li><a>Changelog</a></li>
            <li><a>Blog</a></li>
            <li><a>Download</a></li>
            <li><a>Contact</a></li>
            <li className="ticket-button"><a>New Ticket</a></li>
          </ul>
        </div>

      </div>
    </div>
    
    
  );
};

export default NavBar;