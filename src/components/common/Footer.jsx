const Footer = () => {
  return (
    <footer className="footer-section text-white">
      <div className="container py-5">
        <div className="row gy-4">

          {/* BRAND */}
          <div className="col-md-4">
            <div className="d-flex align-items-center mb-3">
              <span className="fs-2 fw-bold text-info">T</span>
              <h4 className="mb-0 ms-2 fw-bold">technosky</h4>
            </div>

            <p className="footer-text">
              Mollis duis conubia phasellus iaculis hendrerit taciti.
              Ligula morbi velit facilisis imperdiet si suscipit tristique netus cursus.
            </p>

            <div className="d-flex gap-2 mt-3">
              <a href="#" className="social-icon"><i className="bi bi-facebook"></i></a>
              <a href="#" className="social-icon"><i className="bi bi-instagram"></i></a>
              <a href="#" className="social-icon"><i className="bi bi-twitter-x"></i></a>
              <a href="#" className="social-icon"><i className="bi bi-youtube"></i></a>
            </div>
          </div>

          {/* SERVICES */}
          <div className="col-md-2">
            <h6 className="footer-title">Services</h6>
            <ul className="list-unstyled footer-links">
              <li>Cyber Security</li>
              <li>Database</li>
              <li>Cloud Service</li>
              <li>Mobile App</li>
              <li>Web Design</li>
              <li>Online Marketing</li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div className="col-md-2">
            <h6 className="footer-title">Support</h6>
            <ul className="list-unstyled footer-links">
              <li>Help Center</li>
              <li>Ticket Support</li>
              <li>FAQ</li>
              <li>Contact us</li>
            </ul>
          </div>

          {/* COMPANY */}
          <div className="col-md-2">
            <h6 className="footer-title">Company</h6>
            <ul className="list-unstyled footer-links">
              <li>About us</li>
              <li>Leadership</li>
              <li>Careers</li>
              <li>Article & News</li>
              <li>Legal Notice</li>
            </ul>
          </div>

        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom py-3">
        <div className="container d-flex flex-column flex-md-row justify-content-between small">
          <span className="footer-text">
            Copyright © 2026 technosky. All rights reserved.
          </span>
          <div className="d-flex gap-3 footer-text">
            <span>Term of use</span>
            <span>Cookie Policy</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
