import { useQuery } from "@tanstack/react-query";
import { getPostByIdAction } from "@/core/actions/post/getPostByIdAction";
import { getPostRepliesAction } from "@/core/actions/post/getPostReplies.action";
import { PostReplie } from "@/types/post.replie";

export const usePost = (postId: string) => {
  const id = Number(postId);

  const postQuery = useQuery({
    queryKey: ["post", id],
    queryFn: () => getPostByIdAction(id),
  });

  const repliesQuery = useQuery<PostReplie[]>({
    queryKey: ["post-replies", id],
    queryFn: () => getPostRepliesAction(id),
    initialData: [],
  });

  return { postQuery, repliesQuery };
};