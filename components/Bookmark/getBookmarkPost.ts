import { twitterApi } from "@/core/api/twitter-api";
import { PostMapper } from "@/infraestructure/mappers/post.mapper";
import { Post } from "@/types/post";

interface Options {
    page?: number;
    limit?: number;
    userId: number; 
}

export const getBookmarkedPost = async ({ page = 1, limit = 10, userId }: Options): Promise<Post[]> => {
    try {

        const { data } = await twitterApi.get('/posts', {
            params: {
                page,
                itemsPerPage: limit,
                bookmarkedBy: userId 
            }
        });

        return data.map(PostMapper.fromApiToEntity);

    } catch (error) {
        console.log(error);
        throw new Error('No se pudieron cargar los guardados');
    }
};