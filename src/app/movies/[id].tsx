import { useLocalSearchParams } from "expo-router";
import { View, Text } from "react-native";

const MovieDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>Movie ID: {id}</Text>
    </View>
  );
};

export default MovieDetails;
