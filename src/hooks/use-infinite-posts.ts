import { useCallback, useEffect, useRef, useState } from "react";

export interface Post {
  id: number;
  user_id: number;
  title: string;
  body: string;
  thumbnail: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  nextCursor: string | null;
  prevCursor: string | null;
  hasMore: boolean;
}

export interface PostsResponse {
  data: Post[];
  pagination: Pagination;
}

export const API_BASE_URL = "https://playground.nileslabs.com";
const API_URL = "https://playground.nileslabs.com/api/v1/posts";
const PAGE_SIZE = 10;

export type UseInfinitePosts = {
    posts: Post[],
    loading: boolean,
    error: string | null,
    hasMore: boolean,
    loadMore: () => void,
    retry: () => void,
}

export const useInfinitePosts = (): UseInfinitePosts => {
  const [loading, setLoading] = useState<boolean>(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);

  // Prevent multiple simultaneous requests
  const isFetching = useRef(false);

  const fetchPosts = useCallback(async (pageNumber: number) => {
    if (isFetching.current) return;

    isFetching.current = true;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${API_URL}?page=${pageNumber}&limit=${PAGE_SIZE}`,
      );

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const result = await response.json();

      const newPosts: Post[] = result?.data ?? [];
      const pagination: Pagination | undefined = result?.pagination;

      const totalPages = pagination?.totalPages;

      const moreAvailable =
        pagination?.hasNextPage ??
        (totalPages != null
          ? pageNumber < totalPages
          : newPosts.length === PAGE_SIZE);

      setPosts((prevPosts) => {
        const existingIds = new Set(prevPosts.map((post) => post.id));
        const uniquePosts = newPosts.filter(
          (post) => !existingIds.has(post.id),
        );

        return [...prevPosts, ...uniquePosts];
      });

      setHasMore(moreAvailable);
      setPage(pageNumber + 1);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
      isFetching.current = false;
    }
  }, []);

  // Initial API Call
  useEffect(() => {
    fetchPosts(1);
  }, []);

  // Fetch next page
  const loadMore = useCallback(() => {
    if (!loading && !isFetching.current && hasMore) {
      fetchPosts(page);
    }
  }, [loading, hasMore, page, fetchPosts]);

  return {
    posts,
    loading,
    error,
    hasMore,
    loadMore,
    retry: () => fetchPosts(page),
  };
};
