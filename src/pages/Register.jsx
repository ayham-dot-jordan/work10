function Register() {
  console.log("Register page rendered");

  const handleRegister = (e) => {
    e.preventDefault();
    console.log("Register button clicked");
  };

  return (
    <div className="form-box">
      <h1>Register Page</h1>

      <form onSubmit={handleRegister}>
        <div className="input-group">
          <label>Name</label>
          <input type="text" placeholder="Enter your name" />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input type="email" placeholder="Enter your email" />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" placeholder="Enter your password" />
        </div>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;