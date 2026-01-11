
import { hashtagsIdAction } from "@/core/actions/hashtag/getHashtagByIdAction"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"

export const useHashtagId = (id: number | string) => {
  const hashtagsQuery = useInfiniteQuery({
    initialPageParam: 1,
    queryKey: ['hashtag', id],
    queryFn: ({ pageParam }) =>
      hashtagsIdAction({
        page: pageParam,
        id,
      }),
    staleTime: 1000 * 60 * 60 * 24,
    getNextPageParam: (_, pages) => pages.length + 1,
  })

  return { hashtagsQuery }
}