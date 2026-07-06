import "./Footer.css";
export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>ClinicEase</h2>
        <p>Premium wellness journeys</p>
      </div>

      <div>
        <h4>Services</h4>
        <a>All Clinics</a>
        <a>Specialists</a>
      </div>

      <div>
        <h4>Support</h4>
        <a>FAQ</a>
        <a>Privacy</a>
      </div>

      <div>
        <h4>Newsletter</h4>
        <input placeholder="Email" />
      </div>
    </footer>
  );
}
