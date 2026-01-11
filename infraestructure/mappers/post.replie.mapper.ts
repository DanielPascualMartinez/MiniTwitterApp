import { PostReplie } from "@/types/post.replie";
import { User } from "@/types/user";


export class PostMapperReplie {
  static fromApiToEntity(apiData: any): PostReplie {
    
    return{
            id: apiData.id.toString(),
            user: apiData.User,
            content: apiData.content,
            likes: apiData.likesCount,
            retweets: apiData.retweetsCount,
            replies: apiData.repliesCount
        }
  }
}