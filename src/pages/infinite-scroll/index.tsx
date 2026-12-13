import Layout from "../../components/layout";
import { useInfinitePosts } from "../../hooks/use-infinite-posts";
import PostList from "./post-list";

const InfiniteScroll = () => {
  const { posts, loading, hasMore, error, loadMore, retry } =
    useInfinitePosts();

  return (
    <Layout>
      <PostList 
        error={error}
        hasMore={hasMore}
        loadMore={loadMore}
        loading={loading}
        posts={posts}
        retry={retry}
      />
    </Layout>
  );
};

export default InfiniteScroll;
