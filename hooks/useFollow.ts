import { twitterApi } from "@/core/api/twitter-api"
import { useState } from "react"

export const useFollow = () => {
    const [id, setId] = useState(0)
    const [userId, setUserId] = useState<number>()
    const [ pressed, setPressed ] = useState(false)

    const setFollowId = (id: number) => {
        setId(id)
    }

    const setFollowerId = (id: number) => {
        setUserId(id)
    }

    const addFollow = async (id: number) => {
        try {
            await twitterApi.post(
                `/users/${id}/follow`,
                null,
                { params: { userId } }
            )
        } catch (error) {
            console.log("Error al dar like:", error)
        }
    }

    const toggleFollow = () => {
        addFollow(id)
        setPressed(!pressed)
    }

    return {
        pressed,
        toggleFollow,
        setFollowId,
        setFollowerId
    }
}
