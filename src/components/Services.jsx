import { useParams } from "react-router-dom";
function Services() {
  
  const {name} = useParams()
  
  return (
    
    <div className="container-fluid px-4 my-5">

      {/* HEADER */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Our Services ✈️</h1>
        <p className="text-muted">
          Everything you need for your perfect trip
        </p>
      </div>

      {/* CARDS */}
      <div className="row g-4">

        {/* CARD 1 */}
        <div className="col-md-3">
          <div className="card shadow h-100 text-center p-4 service-card">
            <div className="icon">✈️</div>
            <h5 className="mt-3">Flight Booking</h5>
            <p className="text-muted">
              Book affordable flights to any destination worldwide.
            </p>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="col-md-3">
          <div className="card shadow h-100 text-center p-4 service-card">
            <div className="icon">🏨</div>
            <h5 className="mt-3">Hotel Booking</h5>
            <p className="text-muted">
              Luxury & budget hotels at best prices.
            </p>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="col-md-3">
          <div className="card shadow h-100 text-center p-4 service-card">
            <div className="icon">🚗</div>
            <h5 className="mt-3">Transport</h5>
            <p className="text-muted">
              Comfortable travel options for your journey.
            </p>
          </div>
        </div>

        {/* CARD 4 */}
        <div className="col-md-3">
          <div className="card shadow h-100 text-center p-4 service-card">
            <div className="icon">🗺️</div>
            <h5 className="mt-3">Tour Packages</h5>
            <p className="text-muted">
              Custom travel packages for unforgettable experiences.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Services;