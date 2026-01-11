import { View, Text, ActivityIndicator } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { ScrollView } from "react-native-gesture-handler";
import { usePost } from "@/hooks/usePost";
import PostCard from "@/components/post/PostCard";
import PostRepleCard from "@/components/post/PostReplieCard";


const FeedScreen = () => {
  const { id } = useLocalSearchParams();
  const postId = Array.isArray(id) ? id[0] : id;

  const { postQuery} = usePost(postId);

  if (postQuery.isLoading || !postQuery.data) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size={30} />
      </View>
    );
  }

  return (
    <ScrollView>
      <PostCard post={postQuery.data} />

      <View className="p-4">
        <Text className="font-bold mb-3">Respuestas</Text>

      

        {
          postQuery.data.inReplyTo? <PostRepleCard reply={postQuery.data.inReplyTo}/> : undefined
            }
      </View>
    </ScrollView>
  );
};

export default FeedScreen;