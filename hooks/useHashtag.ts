
import { hashtagsAction } from "@/core/actions/hashtag/hashtagaction"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"

export const useHashtag = () => {
    const hashtagsQuery = useInfiniteQuery({
        initialPageParam: 1,
        queryKey: ['hashtag', 'hashtags'],
        queryFn: ({ pageParam }) => {
            return hashtagsAction({ page: pageParam })
        },
        staleTime: 1000 * 60 * 60 * 24,
        getNextPageParam: (lastPage, pages) => pages.length + 1,
    })

    return{
        hashtagsQuery
    }
}