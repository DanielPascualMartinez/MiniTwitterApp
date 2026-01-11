import { twitterApi } from "@/core/api/twitter-api";

export const toggleLikeAction = async (id: number) => {
    // Es vital añadir ?userId=41 (o el ID que corresponda)
    const { data } = await twitterApi.post(`/posts/${id}/like?userId=41`, {});
    return data;
};

export const toggleRetweetAction = async (id: number) => {
    const { data } = await twitterApi.post(`/posts/${id}/retweet?userId=41`, {});
    return data;
};