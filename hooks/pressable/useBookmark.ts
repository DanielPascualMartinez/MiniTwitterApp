import { twitterApi } from "@/core/api/twitter-api"
import { useState } from "react"

export const useBookmark = () => {
    const [nBookmarks, setNBookmarks] = useState(0)
    const [bookmarked, setBookmarked] = useState(false)
    const [id, setId] = useState(0)
    const [userId, setUserId] = useState<number | null>(null)

    const setBookmarksCount = (count: number) => {
        setNBookmarks(count)
    }

    const setPostBookmarkId = (postId: string) => {
        setId(Number(postId))
    }

    const setUserBookmarkId = (id: number) => {
        setUserId(id)
    }

    const addBookmark = async (postId: number) => {
        if (!userId) return console.log("User ID no definido")
        try {
            await twitterApi.post(
                `/posts/${postId}/bookmark`,
                null,
                { params: { userId } }
            )
        } catch (error) {
            console.log("Error al hacer bookmark:", error)
        }
    }

    const toggleBookmark = () => {

            addBookmark(id)

        setBookmarked(!bookmarked)
        setNBookmarks(bookmarked ? nBookmarks - 1 : nBookmarks + 1)
    }

    return {
        nBookmarks,
        bookmarked,
        setBookmarksCount,
        toggleBookmark,
        setPostBookmarkId,
        setUserBookmarkId
    }
}