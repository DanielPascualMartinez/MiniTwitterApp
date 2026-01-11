import { Post } from "@/types/post";
import { twitterApi } from "@/core/api/twitter-api";
import { User } from "@/types/user";

interface Options {
  page?: number;
  limit?: number;
  id: number | string;
}

export const followingAction = async ({
  page = 1,
  limit = 10,
  id,
}: Options): Promise<User[]> => {
  try {
    const { data } = await twitterApi.get<User[]>(
      `/users/${id}/following`,
      {
        params: { page, limit },
      }
    )

    return data
  } catch (error) {
    console.log(error)
    throw new Error('Cannot load feed')
  }
}