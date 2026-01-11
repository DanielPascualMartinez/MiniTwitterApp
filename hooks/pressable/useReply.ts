import { twitterApi } from "@/core/api/twitter-api"
import { useState } from "react"

export const useReply = () => {
    const [nReplies, setNReplies] = useState(0)
    const [replied, setReplied] = useState(false)
    const [id, setId] = useState(0)

    const setRepliesCount = (count: number) => {
        setNReplies(count)
    }

    const toggleReply = () => {
        setReplied(!replied)
        setNReplies(replied ? nReplies - 1 : nReplies + 1)
    }
    const setPostReplyId = (postId: string) => {
        setId(Number(postId))
    }

    return {
        // Props
        nReplies,
        replied,

        // Methods
        setRepliesCount,
        toggleReply,
        setPostReplyId
    }
}