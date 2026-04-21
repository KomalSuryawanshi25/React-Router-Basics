function Footer() {
  return (
    <footer className="bg-dark text-light text-center py-4 mt-5">
      <div className="container-fluid">
        <p className="mb-0">
          © {new Date().getFullYear()} TravelX. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;