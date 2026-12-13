import { useCallback, useEffect, useRef } from "react";
import type { UseInfinitePosts } from "../../hooks/use-infinite-posts";
import Loader from "./loader";
import PostCard from "./post-card";

const PostList = ({
  error,
  hasMore,
  loadMore,
  loading,
  posts,
  retry,
}: Readonly<UseInfinitePosts>) => {
  const observerRef = useRef<null | IntersectionObserver>(null);
  const lastPostRef = useRef(null);

  //   useEffect(() => {
  //     if (loading || !hasMore || error) return;

  //     const observer = new IntersectionObserver(
  //       (entries) => {
  //         if (entries[0].isIntersecting) {
  //           loadMore();
  //         }
  //       },
  //       {
  //         root: null,
  //         rootMargin: "200px",
  //         threshold: 0,
  //       },
  //     );

  //     const currentElement = lastPostRef.current;

  //     if (currentElement) {
  //       observer.observe(currentElement);
  //     }

  //     observerRef.current = observer;

  //     return () => observer.disconnect();
  //   }, [loading, hasMore, error, loadMore]);

  const handleScroll = useCallback(() => {
    if (loading || !hasMore) return;

    const { scrollTop, clientHeight, scrollHeight } = document.documentElement;

    const isNearBottom = scrollTop + clientHeight >= scrollHeight - 100;

    if (isNearBottom) {
      loadMore();
    }
  }, [loading, hasMore, loadMore]);

  useEffect(() => {
    if (loading || !hasMore) return;

    const { scrollHeight, clientHeight } = document.documentElement;

    if (scrollHeight <= clientHeight + 100) {
      loadMore();
    }
  }, [posts, loading, hasMore, loadMore]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        {posts.map((post, index) => {
          const isLast = index === posts.length - 1;

          return (
            <div key={post.id} ref={isLast ? lastPostRef : null}>
              <PostCard {...post} />
            </div>
          );
        })}
      </div>

      {loading && <Loader />}

      {error && (
        <div className="flex flex-col gap-2 items-center justify-center p-4">
          <p>{error}</p>
          <button onClick={retry}>Retry</button>
        </div>
      )}

      {!loading && !error && !hasMore && posts.length > 0 && (
        <div className="flex p-4 text-center">
          <p className="">You have reached the end!</p>
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="flex p-4 text-center">
          <p>No posts found.</p>
        </div>
      )}
    </div>
  );
};

export default PostList;
