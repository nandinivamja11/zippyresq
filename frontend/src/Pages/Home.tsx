import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/main.css";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const Home = () => {
  const scrollToHelp = () => {
    document.getElementById("help")?.scrollIntoView({ behavior: "smooth" });
  };

  const location = useLocation();

  useEffect(() => {
    if ((location as any)?.state?.scrollToHelp) {
      scrollToHelp();
    }
  }, [location]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      issue: (form.elements.namedItem("issue") as HTMLInputElement).value,
      location: (form.elements.namedItem("location") as HTMLInputElement).value,
    };

    if (Object.values(data).some(v => !v)) {
      alert("Please fill all fields");
      return;
    }

    const res = await fetch("/api/help", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    alert(result.message);
  };

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <h1>Roadside help, anytime,<br />anywhere</h1>
        <p>Fast, affordable assistance with trusted mechanics</p>
        <button onClick={scrollToHelp}>Get Help</button>

        <div className="hero-cards">
          <div className="hero-card">
            <img src="https://valleycollision.com/wp-content/uploads/2020/12/common-car-repairs.jpg" />
            <p>Flat tire? We’ll fix it fast</p>
          </div>
          <div className="hero-card">
            <img src="https://euro1.com/wp-content/uploads/2024/05/EURO1-car-accident-repair.png" />
            <p>Engine trouble? Expert help nearby</p>
          </div>
          <div className="hero-card">
            <img src="https://uagarage.com/wp-content/uploads/2024/05/Car-accident-repair-in-Abu-Dhabi-2048x1653.webp" />
            <p>Out of fuel? We deliver quickly</p>
          </div>
        </div>
      </section>

      {/* NEED */}
      <section className="need">
        <div className="need-text">
          <h2>Here for Every<br />Roadside Need</h2>
          <p>24x7 roadside help with verified mechanics and real-time GPS tracking.</p>
          <button onClick={scrollToHelp}>Get Help</button>
        </div>

        <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70" />
      </section>

      {/* SERVICES */}
      <section className="services">
        <img src="https://www.vertumotors.com/custom/123798.jpg" />

        <div className="services-text">
          <h2>Our Services</h2>

          <h3>Engine Help</h3>
          <p>Expert mechanics for engine problems.</p>

          <h3>Flat Tire Fix</h3>
          <p>Quick tire replacement.</p>

          <h3>Fuel Delivery</h3>
          <p>We bring fuel to you.</p>
        </div>
      </section>

      {/* HELP FORM */}
      <section className="stay" id="help">
        <h2>Stay Protected Always</h2>
        <p>Get roadside help anytime, anywhere</p>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Your Name" />
          <input name="phone" placeholder="Mobile number" />
          <input name="issue" placeholder="Describe your issue" />
          <input name="location" placeholder="Your location" />
          <button type="submit">Get Help Now</button>
        </form>
      </section>

      <Footer />
    </>
  );
};

export default Home;
