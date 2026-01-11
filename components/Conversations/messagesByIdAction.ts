import { Post } from "@/types/post";
import { twitterApi } from "@/core/api/twitter-api";
import { PostMapper } from "@/infraestructure/mappers/post.mapper";
import { Conversations } from "@/types/conversations";
import { Messages } from "@/types/messages";

interface Options {
  page?: number;
  limit?: number;
  id: number | string;
  other_id: number | String
}

export const messagesByIdAction = async ({
  page = 1,
  limit = 10,
  id,
  other_id
}: Options): Promise<Messages[]> => {
  try {
    const { data } = await twitterApi.get(
      `/users/${id}/conversations/${other_id}`,
      {
        params: { page, itemsPerPage: limit }
      }
    );

    return data
  } catch (error) {
    console.log(error)
    throw new Error('Cannot load feed')
  }
}