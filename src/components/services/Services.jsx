const services = [
  {
    title: "Graphic Design",
    desc: "Urna auctor sed dictum libero vestibulum orci a imperdiet quisque nullam nam.",
    className: "card-purple",
    icon: "bi bi-palette",
  },
  {
    title: "Mobile App Development",
    desc: "Urna auctor sed dictum libero vestibulum orci a imperdiet quisque nullam nam.",
    className: "card-blue",
    image: "/images/mobile-app.png",
  },
  {
    title: "Cyber Security",
    desc: "Urna auctor sed dictum libero vestibulum orci a imperdiet quisque nullam nam.",
    className: "card-green",
    image: "/images/cyber.jpg",
  },
  {
    title: "Online Marketing",
    desc: "Urna auctor sed dictum libero vestibulum orci a imperdiet quisque nullam nam.",
    className: "card-dark-blue",
    icon: "bi bi-bar-chart",
  },
  {
    title: "Website Development",
    desc: "Urna auctor sed dictum libero vestibulum orci a imperdiet quisque nullam nam.",
    className: "card-dark",
    image: "/images/web.png",
    icon: "bi bi-code-slash",
  },
];

const ServicesSection = () => {
  return (
    <section className="services-section">
      <div className="container">
        <div className="row g-4">
          {services.map((item, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className={`service-card ${item.className}`}>
                {item.image && (
                  <img src={item.image} alt={item.title} />
                )}

                <div className="service-content">
                  {item.icon && <i className={`${item.icon} service-icon`} />}
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
