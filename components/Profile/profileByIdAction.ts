
import { twitterApi } from "@/core/api/twitter-api";

import { User } from "@/types/user";

interface Options {
 
  id: number | string;
}

export const profileByIdAction = async ({

  id,
}: Options): Promise<User> => {
  try {
    const { data } = await twitterApi.get(
      `/users/${id}`,
     
    );

    return data


  } catch (error) {
    console.log(error)
    throw new Error('Cannot load feed')
  }
}