import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/about.css";
import logo from "../assets/mahendra.jpeg";

const About = () => {
  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      <div className="about">

        {/* HERO */}
        <section className="about-hero">
          <div className="hero-overlay">
            <h1>About ZippyResq</h1>
            <p>Your trusted roadside assistance partner</p>
          </div>
        </section>

        {/* OUR STORY */}
        <section className="section container">
          <h2>We’re Here When You Need Us Most</h2>
          <p className="story-text">
            ZippyResq was built with one simple mission — to make roadside assistance fast,
            reliable, and stress-free. Whether it’s a breakdown or an emergency, 
            we ensure help reaches you on time.
          </p>
        </section>

        {/* OUR STORY DETAILS */}
        <section className="section container">
          <h2>Our Story</h2>
          <div className="story-box">
            <p className="story-text">
              We started ZippyResq after seeing how difficult it was for drivers to
              find trustworthy help during emergencies. Long wait times, unclear
              pricing, and unreliable mechanics inspired us to create a platform
              that connects people with verified professionals instantly.
            </p>
          </div>
        </section>

        {/* VALUES */}
        <section className="section container">
          <h2>What We Stand For</h2>

          <div className="values">
            <div className="value-box">
              <h3>Speed</h3>
              <p>Quick response times so you’re never stranded longer.</p>
            </div>

            <div className="value-box">
              <h3>Trust</h3>
              <p>Verified mechanics, transparent pricing, real-time tracking.</p>
            </div>

            <div className="value-box">
              <h3>Safety</h3>
              <p>Your safety is our priority from start to finish.</p>
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section className="section container">
          <h2>Our Team</h2>

          <div className="team">
            <div className="team-card">
              <div className="team-img">
                <img src={logo} alt="Mahendra Kumar" />
              </div>
              <h4>Mahendra Kumar</h4>
              <span>Founder</span>
            </div>
          </div>
        </section>

      </div>

      {/* FOOTER */}
      <Footer />
    </>
  );
};

export default About;
