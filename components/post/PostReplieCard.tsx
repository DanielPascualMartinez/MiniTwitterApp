import { View, Text } from "react-native";
import Avatar from "./Avatar";
import { PostReplie } from "@/types/post.replie";

interface Props {
  reply: PostReplie;
}

const ReplyCard = ({ reply }: Props) => {
  return (
    <View className="flex-row px-4 py-3 border-b border-gray-200">
      <Avatar
        userAvatar={reply.user.avatarUrl}
        userName={reply.user.name}
      />

      <View className="ml-3 flex-1">
        <Text className="font-bold">{reply.user.username}</Text>
        <Text className="text-gray-700 mt-1">{reply.content}</Text>
      </View>
    </View>
  );
};

export default ReplyCard;