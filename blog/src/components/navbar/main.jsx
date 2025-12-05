import moment from "moment";
import { useFetch } from "../useFetch";

const Blogmain = () => {
  const { document: blogs } = useFetch("posts");

  return (
    <div className="container mt-3">
      <h2>All Blogs</h2>
      {!blogs ? (
        <p>Loading...</p>
      ) : blogs.length === 0 ? (
        <p>No blogs found</p>
      ) : (
        blogs.map((blog) => (
          <div key={blog.id} className="card mb-3 p-3 shadow">
            <h4>{blog.title}</h4>
            <p>{blog.body}</p>
            <small className="text-muted fw-bold">Author: {blog.username}</small>
            {blog.createdAt && (
              <small className="mt-2">
                <i>{moment(blog.createdAt.toDate()).calendar()}</i>
              </small>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Blogmain;
