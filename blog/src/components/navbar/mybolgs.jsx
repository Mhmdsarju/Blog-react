import { useEffect, useState } from "react";
import { db, auth } from "../../firebase";
import {collection,deleteDoc,doc,onSnapshot,  query,  where,  updateDoc} from "firebase/firestore";
import Swal from "sweetalert2";

const MyBlogs = () => {
  const [myBlogs, setMyBlogs] = useState([]);
  const [editingBlog, setEditingBlog] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, "posts"),
      where("userId", "==", auth.currentUser.uid)
    );

    const unsub = onSnapshot(q, (snapshot) => {
      setMyBlogs(snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    });

    return () => unsub();
  }, []);

  const deleteBlog = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      await deleteDoc(doc(db, "posts", id));
      Swal.fire("Deleted!", "Your blog has been deleted.", "success");
    }
  };

  const editBlog = (blog) => {
    setEditingBlog(blog.id);
    setEditTitle(blog.title);
    setEditBody(blog.body);
  };

  const updateBlog = async () => {
    const blogRef = doc(db, "posts", editingBlog);

    await updateDoc(blogRef, {
      title: editTitle,
      body: editBody,
    });

    setEditingBlog(null);
    setEditTitle("");
    setEditBody("");

    Swal.fire({
      title: "Updated!",
      text: "Blog updated successfully!",
      icon: "success",
    });
  };

  return (
    <div className="container mt-4">
      <h2>My Blogs</h2>

      {!auth.currentUser && <p>Please login first...</p>}

      {myBlogs.map((blog) => (
        <div key={blog.id} className="card p-3 mt-3">
          {editingBlog === blog.id ? (
            <>
              <input
                className="form-control mb-2"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />

              <textarea
                className="form-control mb-2"
                rows="3"
                value={editBody}
                onChange={(e) => setEditBody(e.target.value)}
              />

              <button
                className="btn btn-sm btn-success mt-3"
                onClick={updateBlog}
              >
                Save
              </button>

              <button
                className="btn btn-sm btn-secondary mt-3"
                onClick={() => setEditingBlog(null)}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <h4>{blog.title}</h4>
              <p>{blog.body}</p>

              <div className="d-flex justify-content-end mt-2">
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => editBlog(blog)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => deleteBlog(blog.id)}
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default MyBlogs;
