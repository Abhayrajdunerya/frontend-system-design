import { API_BASE_URL, type Post } from "../../hooks/use-infinite-posts";


const PostCard = ({ id, body, thumbnail, title }: Readonly<Post>) => {
  return (
    <article className="flex flex-col gap-2 border">
      <div className="">
        Post #{id}
      </div>

      <h2 className="text-xl font-semibold truncate">{title}</h2>

      <img src={`${API_BASE_URL}${thumbnail}`} alt={title} />

      <p>{body}</p>
    </article>
  );
};

export default PostCard;
