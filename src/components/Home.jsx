import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div>

      {/* HERO SECTION */}
      <div
        className="text-white text-center d-flex align-items-center justify-content-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1506929562872-bb421503ef21)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "85vh"
        }}
      >
        <div style={{ backgroundColor: "rgba(0,0,0,0.5)", padding: "30px", borderRadius: "12px" }}>
          <h1 className="display-4 fw-bold">Explore The World 🌍</h1>
          <p className="lead">Best travel packages at affordable prices</p>
          <button className="btn btn-warning btn-lg mt-3" onClick={() => navigate("/contact")}>
            Book Now
          </button>
        </div>
      </div>

      {/* DESTINATIONS */}
      <div className="container-fluid px-4 my-5">

        <h2 className="text-center mb-4 fw-bold">Top Destinations ✈️</h2>

        <div className="row g-4">

          {/* CARD 1 */}
          <div className="col-md-4">
            <div className="card shadow h-100 travel-card">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5>Maldives</h5>
                <p className="text-muted">Crystal clear water paradise</p>
                <button className="btn btn-primary" onClick={() => navigate("/services/maldives")}>View Details</button>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-md-4">
            <div className="card shadow h-100 travel-card">
              <img
                src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5>Paris</h5>
                <p className="text-muted">City of love & lights</p>
                <button className="btn btn-primary" onClick={() => navigate("/services/paris")}>View Details</button>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-md-4">
            <div className="card shadow h-100 travel-card">
              <img
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c"
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5>Dubai</h5>
                <p className="text-muted">Luxury skyscraper city</p>
                <button className="btn btn-primary" onClick= {() =>
                  navigate("/services/dubai")
                }>View Details</button>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;