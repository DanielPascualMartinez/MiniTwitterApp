import { User } from "./user";

export interface PostReplie {
    id: string; 
    user: User;
    content?: string;
    imageUrl?: string;
    likes: number;
    retweets: number;
    replies: number;
}

