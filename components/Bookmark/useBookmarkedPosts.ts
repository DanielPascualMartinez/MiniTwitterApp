import { useInfiniteQuery } from "@tanstack/react-query";
import { getBookmarkedPost } from "@/components/Bookmark/getBookmarkPost";

export const useBookmarkedPosts = (userId: number) => {

    const bookmarksQuery = useInfiniteQuery({
        queryKey: ['posts', 'bookmarks', userId], 
        initialPageParam: 1,
        queryFn: ({ pageParam }) => getBookmarkedPost({ 
            page: pageParam, 
            userId: userId 
        }),
        getNextPageParam: (lastPage, allPages) => lastPage.length > 0 ? allPages.length + 1 : undefined,
    });

    return {
        bookmarksQuery
    };
}