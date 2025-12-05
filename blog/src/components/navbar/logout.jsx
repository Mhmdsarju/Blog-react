import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";

const LogOut = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/", { replace: true }); 
  };

  return (
    <div className="btn btn-danger" onClick={handleLogout}>
      LogOut
    </div>
  );
};

export default LogOut;
