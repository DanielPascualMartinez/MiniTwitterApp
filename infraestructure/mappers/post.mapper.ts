import { Post } from "../../types/post";
import { User } from "@/types/user"

// La base para archivos multimedia es la raíz del servidor
const API_BASE_URL = 'https://tw.navelsystems.com'; 

export class PostMapper {
  static fromApiToEntity(apiData: any): Post {
    
    const getFullUrl = (path?: string) => {
        if (!path) return "";
        if (path.startsWith('http')) return path;
        return `${API_BASE_URL}${path}`;
    };

    const userEntity: User = {
        id: apiData.user?.id || 0,
        username: apiData.user?.username || '',
        name: apiData.user?.name || 'Usuario',
        bio: apiData.user?.bio || '',

        avatarUrl: apiData.user?.avatarUrl ? getFullUrl(apiData.user.avatarUrl) : ""
    };

    return {
        id: apiData.id,
        content: apiData.content || '',
        createdAt: new Date(apiData.createdAt),
        updatedAt: new Date(apiData.updatedAt),
        likesCount: apiData.likesCount || 0,
        retweetsCount: apiData.retweetsCount || 0,
        bookmarksCount: apiData.bookmarksCount || 0,
        repliesCount: apiData.repliesCount || 0,
        user: userEntity,
        hashtags: apiData.hashtags || [],
        inReplyTo: apiData.inReplyTo || "",
        repostOf: apiData.repostOf || "",
        
    };
  }
}