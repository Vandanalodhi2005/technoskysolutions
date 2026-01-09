import SmartWorkSection from "./SmartWorkSection";
import WhatWeDo from "./Whatwedo";

const Hero = () => {
  return (
    <>
      <section
        className="vh-100 d-flex align-items-center text-white"
        style={{
          background:
            "radial-gradient(circle at right, #0d6efd22, #000 60%), url('/assets/images/space.jpg') center/cover",
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 animate__animated animate__fadeInLeft">
              <p className="text-info text-uppercase fw-semibold">
                Start Your Digital Business
              </p>

              <h1 className="display-4 fw-bold">
                We make IT simple,<br /> faster, and less expensive.
              </h1>

              <p className="text-secondary mt-4">
                Technosky Solutions builds scalable, secure and modern digital
                products using latest web technologies.
              </p>

              {/* 🔹 HERO BUTTONS */}
              <div className="d-flex gap-4 mt-4 hero-buttons">
                <button className="btn btn-primary btn-lg px-4 hero-btn-primary">
                  Get Started
                </button>

                <button className="btn btn-outline-light btn-lg px-4 hero-btn-outline">
                  Learn More →
                </button>
              </div>
            </div>

            <div className="col-md-6 text-end animate__animated animate__fadeInRight">
              <img
                src="/assets/gifs/tech.gif"
                className="img-fluid rounded-4 shadow-lg"
                alt="tech"
              />
            </div>
          </div>
        </div>
      </section>

      <WhatWeDo />
      <SmartWorkSection />
    </>
  );
};

export default Hero;
