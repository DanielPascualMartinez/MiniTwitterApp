import { twitterApi } from "@/core/api/twitter-api"
import { useState } from "react"

export const useRetweet = () => {
    const [nRetweets, setNRetweets] = useState(0)
    const [retweeted, setRetweeted] = useState(false)
    const [id, setId] = useState(0)
    const [userId, setUserId] = useState<number | null>(null)

    const setRetweetsCount = (count: number) => {
        setNRetweets(count)
    }

    const setPostRetweetId = (postId: string) => {
        setId(Number(postId))
    }

    const setUserRetweetId = (id: number) => {
        setUserId(id)
    }

    const addRetweet = async (postId: number) => {
        if (!userId) return console.log("User ID no definido")
        try {
            await twitterApi.post(
                `/posts/${postId}/retweet`,
                null,
                { params: { userId } }
            )
        } catch (error) {
            console.log("Error al retweetear:", error)
        }
    }

    const toggleRetweet = () => {

            addRetweet(id)

        setRetweeted(!retweeted)
        setNRetweets(retweeted ? nRetweets - 1 : nRetweets + 1)
    }

    return {
        nRetweets,
        retweeted,
        setRetweetsCount,
        toggleRetweet,
        setPostRetweetId,
        setUserRetweetId
    }
}