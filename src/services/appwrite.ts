import { Client, Databases, ID, Query } from "react-native-appwrite";
// TRACK USER SAERCHES
export interface Movie {
  id: number;
  movieId: number;
  title: string;
  poster_path: string;
  existingMovie: string | undefined;
}

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;
const endpoint = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!;
const projectId = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;

const client = new Client().setEndpoint(endpoint).setProject(projectId);

const databases = new Databases(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const results = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal("searchTerm", query),
    ]);

    //Check if record is already stored

    if (results?.documents?.length > 0) {
      const existingMovie = results.documents.at(0);
      await databases.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        // @ts-expect-error
        existingMovie.$id,
        {
          // @ts-expect-error
          count: existingMovie.count + 1,
        },
      );
    } else {
      await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        searchTerm: query,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
        count: 1,
        movie_id: movie.id,
        title: movie.title,
      });
    }
  } catch (error) {
    console.error(error);
    throw error;
  }
};
//If record found increase count
//Check if no record found, create record
