import { getUserByIdAction } from "@/core/actions/user/getUserByIdAction"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { ConversationsAction } from "@/components/Conversations/getConversationByIdAction"
import { followingAction } from "@/core/actions/user/followingAction"

export const useUsuario = (id: number | string) => {
    const usersQuery = useInfiniteQuery({
        initialPageParam: 1,
        queryKey: ['user', 'users'],
        queryFn: ({ pageParam }) => {
            return getUserByIdAction({ page: pageParam })
        },
        staleTime: 1000 * 60 * 60 * 24,
        getNextPageParam: (pages) => pages.length + 1,
    })


    // const userPostsQuery = useInfiniteQuery({
    //  initialPageParam: 1,
    // queryKey: ['post', id],
    //  queryFn: ({ pageParam }) =>
    // getPostByUser({
    //    page: pageParam,
    //     id,
    //     }),
    // staleTime: 1000 * 60 * 60,
    //  getNextPageParam: (, pages) => pages.length + 1,
    //   })

    const userConversationsQuery = useInfiniteQuery({
        initialPageParam: 1,
        queryKey: ['conversations', id],
        queryFn: ({ pageParam }) =>
            ConversationsAction({
                page: pageParam,
                id,
            }),
        staleTime: 1000 * 60 * 60,
        getNextPageParam: (_, pages) => pages.length + 1,
    })

    const userFollowingQuery = useInfiniteQuery({
    initialPageParam: 1,
    queryKey: ['following', id],
    queryFn: ({ pageParam }) =>
      followingAction({
        page: pageParam,
        id,
      }),
    staleTime: 1000 * 60 * 60,
    getNextPageParam: (_, pages) => pages.length + 1,
    })

    return {
        usersQuery,
        userConversationsQuery
    }
}