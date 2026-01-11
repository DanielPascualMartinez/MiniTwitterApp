
import { twitterApi } from "@/core/api/twitter-api";
import { Conversations } from "@/types/conversations";


interface Options {
    page?: number;
    limit?: number;
    id: number | string;
}

export const ConversationsAction = async ({
  page = 1,
  limit = 10,
  id,
}: Options): Promise<Conversations[]> => {
  try {
    const { data } = await twitterApi.get<Conversations[]>(
     `/users/${id}/conversations`,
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