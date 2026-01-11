import { twitterApi } from "@/core/api/twitter-api";
import { PostMapperReplie } from "@/infraestructure/mappers/post.replie.mapper";
import { PostReplie } from "@/types/post.replie";

export const getPostRepliesAction = async (
  postId: number
): Promise<PostReplie[]> => {

  const iri = `/posts/${postId}`;
  const { data } = await twitterApi.get("/posts");

  const posts = data["hydra:member"] ?? [];

  return posts
    .filter((p: any) => p.inReplyTo === iri)
    .map(PostMapperReplie.fromApiToEntity);
};