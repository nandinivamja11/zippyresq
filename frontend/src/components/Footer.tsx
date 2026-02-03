import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  const handleGetHelpNow = () => {
    navigate("/", { state: { scrollToHelp: true } });
  };

  return (
    <footer className="footer">
      {/* LEFT */}
      <div className="footer-col">
        <h3>Help</h3>
        <p>24x7 roadside support, just a tap away</p>
      </div>

      {/* MIDDLE */}
      <div className="footer-col">
        <h3>Contact</h3>
        <p>+91 9876543210</p>
        <p>support@zippyresq.com</p>
      </div>

      {/* RIGHT */}
      <div className="footer-col footer-form">
        <h3>Connect</h3>

        <input type="text" placeholder="Your Name" />
        <input type="text" placeholder="Mobile number" maxLength={10}/>
        <textarea placeholder="Describe your issue"></textarea>
        <input type="text" placeholder="Your location" />

        <button onClick={handleGetHelpNow}>Get Help Now</button>
      </div>
    </footer>
  );
};

export default Footer;
