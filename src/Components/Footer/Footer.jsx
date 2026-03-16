import React from 'react';

const Footer = () => {
    return (
        <footer className="footer sm:footer-horizontal bg-black text-white border rounded-sm mt-4 text-base-content p-10">
  <aside>
    <h3 className='font-semibold text-xl'>
      CS-Ticket System
    </h3>
    <p>This project is built to help track and manage issues <br /> efficiently by allowing users to monitor tasks that <br /> are in progress and mark them as resolved. <br />It provides a simple and interactive interface <br />for managing workflow and improving productivity</p>
  </aside>
  <nav>
    <h6 className="footer-title">Services</h6>
    <a className="link link-hover">Branding</a>
    <a className="link link-hover">Design</a>
    <a className="link link-hover">Marketing</a>
    <a className="link link-hover">Advertisement</a>
  </nav>
  <nav>
    <h6 className="footer-title">Company</h6>
    <a className="link link-hover">About us</a>
    <a className="link link-hover">Contact</a>
    <a className="link link-hover">Jobs</a>
    <a className="link link-hover">Press kit</a>
  </nav>
  <nav>
    <h6 className="footer-title">Legal</h6>
    <a className="link link-hover">Terms of use</a>
    <a className="link link-hover">Privacy policy</a>
    <a className="link link-hover">Cookie policy</a>
  </nav>
</footer>
    );
};

export default Footer;