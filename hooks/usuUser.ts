import { getUserByIdAction } from "@/core/actions/user/getUserByIdAction"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { ConversationsAction } from "@/components/Conversations/getConversationByIdAction"

export const useUser = () => {
    const usersQuery = useInfiniteQuery({
        initialPageParam: 1,
        queryKey: ['user', 'users'],
        queryFn: ({ pageParam }) => {
            return getUserByIdAction({ page: pageParam })
        },
        staleTime: 1000 * 60 * 60 * 24,
        getNextPageParam: (pages) => pages.length + 1,
    })

    return{
        usersQuery
    }
}