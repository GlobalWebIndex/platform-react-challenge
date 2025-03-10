import { Link } from "react-router-dom";

const ErrorPage = () => {

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light text-center p-4">
      <h1 className="display-1 fw-bold text-primary">404</h1>
      <p className="fs-3">Oops! Page not found.</p>
      <p className="lead text-muted mb-4">
        The page you're looking for doesn't exist.
      </p>
      <Link to="/" className="btn btn-primary">
        Go Home
      </Link>
    </div>
  );
};

export default ErrorPage;
