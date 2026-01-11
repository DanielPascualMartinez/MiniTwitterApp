import { profileByIdAction } from "@/components/Profile/profileByIdAction"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { ConversationsAction } from "@/components/Conversations/getConversationByIdAction"

export const useProfile = (id_profile: number|string) => {
  const id = Number(id_profile);

  const profileQuery = useQuery({
    queryKey: ["post", id],
    queryFn: () => profileByIdAction({id}),
  });



  return { profileQuery, };
};