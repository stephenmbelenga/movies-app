import { images } from "@/constants/images";
import { icons } from "@/constants/icons";

import { fetchMovies } from "@/services/api";
import useFetch from "@/services/usefetch";

import { View, Text, Image, FlatList, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";

import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import { updateSearchCount } from "@/services/appwrite";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  // CHK
  const {
    data: movies,
    loading,
    refetch: loadMovies,
    reset,
    error,
  } = useFetch(() => fetchMovies({ query: searchQuery }), false);

  //
  useEffect(() => {
    const timeOutId = setTimeout(async () => {
      if (searchQuery.trim()) {
        await loadMovies();

        if (movies?.length > 0)
          await updateSearchCount(searchQuery, movies.at(0));
      } else {
        reset();
      }
    }, 1000);
    return () => clearTimeout(timeOutId);
  }, [searchQuery]);

  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        className="flex-1 w-full z-0 absolute"
        resizeMode="cover"
      />
      <FlatList
        data={movies}
        renderItem={({ item }) => <MovieCard {...item} />}
        keyExtractor={(item) => item.id.toString()}
        className="px-5"
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "center",
          gap: 16,
          marginVertical: 16,
        }}
        contentContainerStyle={{
          paddingBottom: 10,
        }}

        ListHeaderComponent={
          <>
            <View className="w-full flex-row justify-center mt-20">
              <Image source={icons.logo} className="w-12 h-10" />
            </View>
            <View className="my-5">
              <SearchBar
                placeholder="Search Movies..."
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
              />
            </View>
            {loading && (
              <ActivityIndicator
                size="large"
                color="#0000ff"
                className="my-3"
              />
            )}

            {!loading && searchQuery.trim() && movies?.length > 0 && (
              <Text className="text-xl text-white font-bold">
                Search results for <Text>{searchQuery}</Text>
              </Text>
            )}
          </>
        }
        ListEmptyComponent={
          !loading && !error ? (
            <View className="mt-10 px-5">
              <Text className="text-center text-white">
                {searchQuery.trim()
                  ? "No Movies Found!!"
                  : "Search for a movie..."}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default Search;
