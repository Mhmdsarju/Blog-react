import { Link } from "react-router-dom";
import LogOut from "./logout";

const Navbar = () => {
  return (
    <>
      <div
        className="container-fluid d-flex justify-content-center align-items-center border gap-5 p-3"
        style={{ backgroundColor: "#5904f6a7" }}
      >
        <ul className="d-flex gap-4 list-unstyled m-0">
          <li>
            <Link to="/home">
              <button className="btn  px-3">Home</button>
            </Link>
          </li>

          <li>
            <Link to="/myblog">
              <button className="btn  px-3">My Blogs</button>
            </Link>
          </li>

          <li>
            <Link to="/addblog">
              <button className="btn  px-3">Add Blog</button>
            </Link>
          </li>

          <li>
            <LogOut />
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
