import { PostReplie } from "./post.replie";
import { User } from "./user";

export interface Post {
    id:             number;
    content:        string;
    createdAt:      Date;
    updatedAt:      Date;
    likesCount:     number;
    retweetsCount:  number;
    bookmarksCount: number;
    repliesCount:   number;
    user:           User;
    inReplyTo:      PostReplie;
    repostOf:       string;
    hashtags:       string[];
}


