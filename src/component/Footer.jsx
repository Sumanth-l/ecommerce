import '../component/Footer.css'


export default function Footer() {
  return (
    <div className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2 className="footer-logo">Bewakoof</h2>
          <p>India’s coolest fashion brand.</p>
        </div>

        <div className="footer-section">
          <h3>Customer Service</h3>
          <p>Contact Us</p>
          <p>Return Policy</p>
          <p>Track Order</p>
        </div>

        <div className="footer-section">
          <h3>Company</h3>
          <p>About Us</p>
          <p>Careers</p>
          <p>Privacy Policy</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>Twitter</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Bewakoof Clone | Built by You Sumanth L</p>
      </div>
    </div>
  );
}
