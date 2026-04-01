import { useParams } from "react-router-dom";

const BlogDetail = () => {
  const { id } = useParams();

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        Blog #{id}
      </h1>

      <p className="text-gray-600">
        Full blog content yaha aayega. Abhi ke liye tum dynamic data ya API connect kar sakte ho.
      </p>
    </div>
  );
};

export default BlogDetail;