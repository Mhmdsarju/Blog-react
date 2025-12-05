import { useState, useEffect } from "react";
import { useNavigate ,Link} from "react-router-dom";
import { auth, db } from "../firebase";
import {createUserWithEmailAndPassword,GoogleAuthProvider,signInWithPopup} from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import { toast } from "react-toastify";
import { useAuth } from "./authcontext";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate("/home", { replace: true });
  }, [user, navigate]);

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password.length < 6) return toast.error("Password must be 6+ chars ❗");

    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);

      await setDoc(doc(db, "users", res.user.uid), {
        username,
        email,
        createdAt: new Date(),
      });

      toast.success("Account Created 🎉");
      navigate("/home", { replace: true });

    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      await setDoc(doc(db, "users", result.user.uid), {
        username: result.user.displayName || "User",
        email: result.user.email,
        createdAt: new Date()
      });

      toast.success("Signed up with Google 🎉");
      navigate("/home", { replace: true });

    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow-lg" style={{ width: "380px" }}>
        <h3 className="text-center mb-3">Signup</h3>

        <form onSubmit={handleSignup}>
          <div className="mb-3">
            <label>Username</label>
            <input type="text" className="form-control"
              value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input type="email" className="form-control"
              value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input type="password" className="form-control"
              value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button className="btn btn-success w-100 mb-3">Create Account</button>
        </form>

        <div className="text-center mb-2">or</div>

        <button className="btn btn-outline-primary w-100" onClick={handleGoogleSignup}>
          Signup with Google
        </button>
         <p className="text-center mt-3">
        Already have an account? <Link to="/">Login</Link>
      </p>
      </div>
     
    </div>
  );
};

export default Signup;
