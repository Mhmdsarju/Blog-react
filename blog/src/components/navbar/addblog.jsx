import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFire } from "../useFire";
import { auth, db } from "../../firebase";   
import { doc, getDoc } from "firebase/firestore"; 
import { toast } from "react-toastify";

const AddBlog = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const { addDocument, error, document } = useFire("posts");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please fill all fields");
      return;
    }

    const user = auth.currentUser;

    const userDoc = await getDoc(doc(db, "users", user.uid));
    const username = userDoc.data().username;

    await addDocument({
      title,
      body: content,
      userId: user.uid,
      username,                                
      createdAt: new Date()
    });
    toast.success("Post Added SuccessFully ✅");
    navigate("/home");
  };

  return (
    <div className="container mt-3">
      <h2>Add Blog</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          type="text"
          placeholder="Enter Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="form-control"
          placeholder="Write your blog content..."
          style={{ height: "200px" }}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button className="btn btn-primary mt-3" type="submit">
          Post Blog
        </button>
      </form>
    </div>
  );
};

export default AddBlog;
