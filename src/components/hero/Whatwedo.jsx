const WhatWeDo = () => {
  const services = [
    {
      title: "Mobile Application Development",
      desc:
        "We build scalable, secure and high-performance mobile applications tailored to your business needs.",
      img: "/assets/icons/mobile-app.jpg",
    },
    {
      title: "Desktop Application Development & Website",
      desc:
        "Modern desktop software and responsive websites using cutting-edge technologies.",
      img: "/assets/icons/web-dev.jpg",
    },
    {
      title: "Digital Marketing & Branding",
      desc:
        "Helping brands grow online with strategic marketing and powerful digital identity.",
      img: "/assets/icons/marketing.jpg",
    },
  ];

  return (
    <section className="py-5 bg-dark text-white">
      <div className="container text-center mb-5">
        <p className="text-info text-uppercase fw-semibold mb-2">
          What We Do
        </p>
        <h2 className="fw-bold display-6">
          Let us change the way you think <br /> about technology.
        </h2>
      </div>

      <div className="container">
        <div className="row g-4">
          {services.map((item, index) => (
            <div
              key={index}
              className="col-md-4 animate__animated animate__fadeInUp"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="card h-100 bg-black text-white border-0 shadow-lg rounded-4 p-4 service-card">

                {/* ICON / IMAGE */}
                <div className="service-icon mb-4">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="img-fluid"
                  />
                </div>

                <h4 className="text-info mb-3">{item.title}</h4>
                <p className="text-secondary small">{item.desc}</p>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
