import { Post } from "@/types/post";
import { twitterApi } from "@/core/api/twitter-api";
import { PostMapper } from "@/infraestructure/mappers/post.mapper";

interface Options {
  page?: number;
  limit?: number;
  id: number | string;
}

export const hashtagsIdAction = async ({
  page = 1,
  limit = 10,
  id,
}: Options) => {
  try {
    const { data } = await twitterApi.get<Post[]>(
      `/hashtags/${id}/posts`,
      {
        params: { page, limit },
      }
    )

    return data.map(PostMapper.fromApiToEntity)
  } catch (error) {
    console.log(error)
    throw new Error('Cannot load feed')
  }
}