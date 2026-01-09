const Services = () => {
  const services = [
    "Web Development",
    "MERN Stack Apps",
    "UI/UX Design",
  ];

  return (
    <section className="py-5 bg-black text-white">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold">Our Services</h2>
        <div className="row g-4">
          {services.map((service, index) => (
            <div key={index} className="col-md-4 animate__animated animate__fadeInUp">
              <div className="card bg-dark text-white h-100 shadow border-0">
                <div className="card-body">
                  <h5 className="text-info">{service}</h5>
                  <p className="text-secondary">
                    High-quality, scalable, and secure digital solutions.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
