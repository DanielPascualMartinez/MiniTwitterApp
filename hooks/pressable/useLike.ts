import { twitterApi } from "@/core/api/twitter-api"
import { useState } from "react"

export const useLike = () => {
    const [nLikes, setNLikes] = useState(0)
    const [liked, setLiked] = useState(false)
    const [id, setId] = useState(0)
    const [userId, setUserId] = useState<number | null>(null)

    const setLikesCount = (count: number) => {
        setNLikes(count)
    }

    const setPostLikeId = (postId: string) => {
        setId(Number(postId))
    }

    const setUserLikeId = (id: number) => {
        setUserId(id)
    }

    const addLike = async (postId: number) => {
        if (!userId) return console.log("User ID no definido")
        try {
            await twitterApi.post(
                `/posts/${postId}/like`,
                null,
                { params: { userId } }
            )
        } catch (error) {
            console.log("Error al dar like:", error)
        }
    }

    const toggleLike = () => {
 
            addLike(id)
     

        setLiked(!liked)
        setNLikes(liked ? nLikes - 1 : nLikes + 1)
    }

    return {
        nLikes,
        liked,
        setLikesCount,
        toggleLike,
        setPostLikeId,
        setUserLikeId
    }
}