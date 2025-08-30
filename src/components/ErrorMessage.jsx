const ErrorMessage = ({ message }) => {
  return (
    <div className="error-message">
      <i className="fas fa-exclamation-triangle error-icon"></i>
      <p className="error-text">{message}</p>
    </div>
  );
};

export default ErrorMessage;
