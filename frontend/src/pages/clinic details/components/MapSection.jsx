import { FiNavigation } from "react-icons/fi";

function MapSection() {
  return (
    <section className="map">
      <img src={""} alt="Map of clinic location in NYC Upper East Side" />
      <div className="glass">
        <p className="title-sm">ClinicEase Navigation</p>
        <p className="sub">452 Park Ave, Suite 1200, NY</p>
        <button className="dir-btn">
          <FiNavigation size={14} /> Get Directions
        </button>
      </div>
    </section>
  );
}

export default MapSection;
