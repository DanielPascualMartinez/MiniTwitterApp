import { User } from "@/types/user";
import { twitterApi } from "@/core/api/twitter-api";

interface Options {
    page?: number;
    limit?: number;
}

export const getUserByIdAction = async ({ page = 1, limit = 10 }: Options) => {
    try {
        const { data } = await twitterApi.get<User[]>('/users',{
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