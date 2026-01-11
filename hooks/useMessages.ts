import { messagesByIdAction } from "@/components/Conversations/messagesByIdAction"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { ConversationsAction } from "@/components/Conversations/getConversationByIdAction"

export const useMessageUsuario = (myId: number | string, otherId: number | string) => {
    
    const messageUsuarioQuery = useInfiniteQuery({
        initialPageParam: 1,
        queryKey: ['messages', 'conversation', myId, otherId], 
        
        queryFn: ({ pageParam }) => {
            // Pasamos los parámetros obligatorios a la acción
            return messagesByIdAction({ 
                page: pageParam, 
                id: myId, 
                other_id: otherId 
            });
        },
        
        staleTime: 1000 * 60 * 5, 
        getNextPageParam: (lastPage, allPages) => lastPage.length > 0 ? allPages.length + 1 : undefined,
    });

    return {
        messageUsuarioQuery
    };

}
