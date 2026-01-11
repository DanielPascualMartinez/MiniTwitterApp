import { User } from "@/types/user";
import { twitterApi } from "@/core/api/twitter-api";
import { Hashtag } from "@/types/hashtag";

interface Options {
    page?: number;
    limit?: number;
}

export const hashtagsAction = async ({ page = 1, limit = 10 }: Options) => {
    try {
        const { data } = await twitterApi.get<Hashtag[]>('/hashtags',{
            params: {
                page,
            }
        });
        return data;
    } catch (error) {
        console.log(error);
        throw 'Cannot load feed'
    }
}