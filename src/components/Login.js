import React, {useState} from "react";
import { useNavigate } from "react-router-dom";

const Login = (props) => {
  const [credentials, SetCredentials] = useState({email: "", password: ""})
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
   e.preventDefault();
      const response = await fetch("http://localhost:5000/api/auth/login",{
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        },
      body: JSON.stringify({email: credentials.email, password: credentials.password}),
  });
    const json = await response.json();
    console.log(json);
    const authToken = json.authToken || json.authtoken;
    if (json.success && authToken) {
      localStorage.setItem("token", authToken);
      navigate("/");
      props.showAlert("Logged in successfully", "success");
    } else {
      const errorMessage = json.error || (json.errors && json.errors[0]?.msg) || "Invalid credentials";
      props.showAlert(errorMessage, "danger");
    }
  }
   const onChange = (e) => {
    SetCredentials({ ...credentials, [e.target.name]: e.target.value });
  };
  return (
    <div>
      <h2>Login to iNotebook</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            {" "}
            Email address{" "}
          </label>
          <input
            type="email"
            className="form-control"
            value={credentials.email}
            onChange={onChange}
            id="email"
            name="email"
            autoComplete="off"
            aria-describedby="emailHelp"
            placeholder="Enter your email"
          />
          <div id="emailHelp" className="form-text">
            We'll never share your email with anyone else.
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            {" "}
            Password{" "}
          </label>
          <input
            type="password"
            className="form-control"
            onChange={onChange}
            value={credentials.password}
            name="password"
            id="password"
            autoComplete="off"
            placeholder="Enter your password"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
      <div className="alert alert-info mt-4" role="alert">
        <strong>New User?</strong> You must <a href="/signup">create an account first</a> before you can login. 
        After signup, you will be automatically logged in and can add notes.
      </div>
      <p className="mt-3">
        New user? <a href="/signup">Create an account</a> to login and add notes.
      </p>
    </div>
  );
};

export default Login;
