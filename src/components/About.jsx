function About() {
  return (
    <div className="container-fluid px-4 my-5">

      {/* HERO SECTION */}
      <div
        className="text-white text-center d-flex align-items-center justify-content-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1500530855697-b586d89ba3ee)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
          borderRadius: "15px"
        }}
      >
        <div style={{ backgroundColor: "rgba(0,0,0,0.5)", padding: "20px", borderRadius: "10px" }}>
          <h1 className="fw-bold">About TravelX 🌍</h1>
          <p className="lead">
            We turn your travel dreams into reality
          </p>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="row align-items-center mt-5">

        {/* IMAGE */}
        <div className="col-md-6 mb-3">
          <img
            src="https://images.unsplash.com/photo-1526779259212-939e64788e3c"
            className="img-fluid rounded shadow"
            style={{ height: "400px", objectFit: "cover", width: "100%" }}
          />
        </div>

        {/* TEXT */}
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">Who We Are ✈️</h2>

          <p className="text-muted">
            We are a premium travel agency offering flight bookings,
            hotel reservations, and custom tour packages across the world.
            Our mission is to make travel easy, affordable, and unforgettable.
          </p>

          <ul className="list-unstyled mt-3">
            <li>✔ Best travel deals worldwide</li>
            <li>✔ 24/7 customer support</li>
            <li>✔ Luxury & budget packages</li>
          </ul>

          <button className="btn btn-primary mt-3">
            Explore Destinations
          </button>
        </div>

      </div>

      {/* STATS SECTION */}
      <div className="row text-center mt-5">

        <div className="col-md-4">
          <div className="card shadow p-4">
            <h2>50+</h2>
            <p>Countries Covered</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-4">
            <h2>10K+</h2>
            <p>Happy Travelers</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-4">
            <h2>24/7</h2>
            <p>Support</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default About;