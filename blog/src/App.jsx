import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Suspense, lazy } from "react";
import ProtectedRoute from "./components/protectedroutes";
import { AuthProvider } from "./components/authcontext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const Login = lazy(() => import("./components/login"));
const Signup = lazy(() => import("./components/signup"));
const AddBlog = lazy(() => import("./components/navbar/addblog"));
const Blogmain = lazy(() => import("./components/navbar/main"));
const Layout = lazy(() => import("./components/layout"));
const MyBlogs = lazy(() => import("./components/navbar/mybolgs"));

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={2000} />
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<h2>Loading...</h2>}>
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route element={<ProtectedRoute> <Layout /> </ProtectedRoute> }>
                <Route path="/home" element={<Blogmain />} />
                <Route path="/myblog" element={<MyBlogs />} />
                <Route path="/addblog" element={<AddBlog />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
