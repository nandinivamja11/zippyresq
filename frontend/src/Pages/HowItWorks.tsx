import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/howitworks.css";
import { useNavigate } from "react-router-dom";

const HowItWorks = () => {
  const navigate = useNavigate();

  const handleRequestHelp = () => {
    navigate("/", { state: { scrollToHelp: true } });
  };
  return (
    <>
      <Navbar />

            {/* TAP IN */}
      <section className="tapin">
        <div className="tap-row">
          <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" />
          <div>
            <h3>Tap In</h3>
            <p>Open the app or call us anytime.</p>
          </div>
        </div>

        <div className="tap-row reverse">
          <div>
            <h3>Get Help</h3>
            <p>Nearest verified mechanic is dispatched instantly.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70" />
        </div>

        <div className="tap-row">
          <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" />
          <div>
            <h3>Drive Safe</h3>
            <p>Transparent pricing and quick fixes.</p>
          </div>
        </div>
      </section>
      
      {/* FAQ */}
      <section className="faq">
        <h2>FAQs</h2>

        <div className="faq-grid">
          <div>
            <h4>How do I request?</h4>
            <p>Simply tap the app or call our hotline anytime, day or night.</p>
          </div>

          <div>
            <h4>Where do you operate?</h4>
            <p>
              We cover major cities and highways across India, partnering
              with local garages.
            </p>
          </div>

          <div>
            <h4>How fast is the service?</h4>
            <p>
              Our real-time GPS tracking helps dispatch the nearest mechanic
              quickly.
            </p>
          </div>

          <div>
            <h4>Are prices transparent?</h4>
            <p>
              Yes, you see all charges upfront before confirming any service.
            </p>
          </div>

          <div>
            <h4>Who are your mechanics?</h4>
            <p>
              We work only with verified, trusted local mechanics for quality repairs.
            </p>
          </div>

          <div>
            <h4>What if I need help at night?</h4>
            <p>
              Our 24×7 support means you can call or tap anytime.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact">
        <div className="contact-left">
          <h1>Contact Us</h1>
          <p>
            Reach out anytime—our team is ready to help you get
            back on the road quickly.
          </p>
        </div>

        <div className="contact-form">
          <label>Your Name</label>
          <input placeholder="Enter full name" />

          <label>Phone Number</label>
          <input placeholder="Enter phone number" />

          <label>Issue Details</label>
          <textarea placeholder="Describe your problem" />

          <button type="button" onClick={handleRequestHelp}>Request Help</button>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HowItWorks;
