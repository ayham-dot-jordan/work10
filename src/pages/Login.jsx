function Login() {
  console.log("Login page rendered");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login button clicked");
  };

  return (
    <div className="form-box">
      <h1>Login Page</h1>

      <form onSubmit={handleLogin}>
        <div className="input-group">
          <label>Email</label>
          <input type="email" placeholder="Enter your email" />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" placeholder="Enter your password" />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;