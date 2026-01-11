import { twitterApi } from "@/core/api/twitter-api";
import { Post } from "@/types/post"; // Tu interfaz limpia (entidad)
import { PostMapper } from "@/infraestructure/mappers/post.mapper"

export const getPostByIdAction = async (id: number | string): Promise<Post> => {
    try {

        const { data } = await twitterApi.get<Post>(`/posts/${id}`);


        return PostMapper.fromApiToEntity(data);
    } catch (error) {
        console.log(error);
        throw "Cannot fetch post detail";
    }
}