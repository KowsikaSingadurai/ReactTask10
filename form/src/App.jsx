import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = () => {
    if (email === "" || password === "") {
      setError("Fill all fields");
    } else if (!email.includes("@") || !email.includes(".")) {
      setError("Enter valid email");
    } else if (password.length < 6) {
      setError("Password must be 6 characters");
    } else {
      setError("");
      alert("Login Successful");
    }
  };

  return (
    <div>
      <h2>Login Form</h2>

      <input
        type="text"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={login}>Login</button>

      <p style={{ color: "red" }}>{error}</p>
    </div>
  );
}

export default App;