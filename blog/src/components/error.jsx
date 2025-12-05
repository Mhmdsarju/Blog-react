import React from "react";
import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 text-center bg-light p-4">
      <h1 className="display-1 fw-bold text-danger mb-4">404</h1>
      <p className="fs-4 text-dark mb-4">
        Oops! The page you're looking for does not exist.
      </p>

      <button
        onClick={handleGoHome}
        className="btn btn-success px-4 py-2"
      >
        Go Back Home
      </button>
    </div>
  );
};

export default ErrorPage;
