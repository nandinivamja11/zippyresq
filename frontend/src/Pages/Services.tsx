import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/services.css";

const Services = () => {
  return (
    <>
      <Navbar />

      <section className="services-section">
        <h1>Our Services</h1>
        <p>Fast, reliable roadside help anytime you need it.</p>

        <div className="services-box">
          <img src="https://autoaid.in/wp-content/uploads/2023/12/Image-2-1.jpg" />
          <div className="service-text">
            <h3>Engine Support</h3>
            <p>Expert help for engine troubles.</p>

            <h3>Flat Tire Help</h3>
            <p>Quick tire changes.</p>

            <h3>Fuel Delivery</h3>
            <p>We bring fuel to you.</p>
          </div>
        </div>
      </section>

       {/* ===== ONLY THIS IS NEW ===== */}
      <section className="service-image-testimonial">
        <div className="sit-container">
          
          {/* LEFT IMAGE */}
          <div className="sit-image">
            <img src="https://lirp.cdn-website.com/c8451a17/dms3rep/multi/opt/Breakdown+Recovery+Wigan-be976ad1-640w.png" alt="Roadside service" />
          </div>

          {/* RIGHT BLUE BOX */}
          <div className="sit-box">
            <div className="sit-stars">★★★★★</div>
            <p className="sit-text">
              "Zippy Resq saved me during a midnight breakdown — fast,
              friendly and reliable every time."
            </p>
            <span className="sit-name">Ravi K.</span>
          </div>

        </div>
      </section>

      <section className="gallery-section">
      <h2>Gallery</h2>
      <p>Snapshots of our team and roadside rescues</p>

      <div className="gallery-grid">
        <img src="https://thumbs.dreamstime.com/b/worried-asian-japanese-woman-stress-stranded-street-roadside-car-engine-failure-having-mechanic-problem-needing-repair-133013094.jpg" alt="gallery 1" />
        <img src="https://www.shutterstock.com/image-photo/mechanic-driver-providing-roadside-assistance-600nw-2648126213.jpg" alt="gallery 2" />
        <img src="https://roadserve.in/wp-content/uploads/2021/05/Periodic-service-roadserve.jpg" alt="gallery 3" />
        <img src="https://www.tanner-motors.com/wp-content/uploads/2020/01/mechanic-01.jpg" alt="gallery 4" />
        <img src="https://staticimg.insurancedekho.com/uploads/news/images-new/article/5e9ebfe0dbdf8.jpg" alt="gallery 5" />
        <img src="https://miro.medium.com/1*JktzC9GrA_l4yz0cCy8a5Q.jpeg" alt="gallery 6" />
      
      </div>
    </section>


      <Footer />
    </>
  );
};

export default Services;
