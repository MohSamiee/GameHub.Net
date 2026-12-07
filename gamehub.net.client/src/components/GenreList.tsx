import {
  Button,
  Heading,
  HStack,
  Image,
  List,
  ListItem,
} from "@chakra-ui/react";
import useGenres from "../hooks/useGenres";
import { getCroppedImageUrl } from "../services/imgae-url";
import useGameQueryStore from "../store";
import GenreListSkeleton from "./GenreListSkeleton";

const GenreList = () => {
  const { data, isLoading, error } = useGenres();
  const selectedGenreId = useGameQueryStore((s) => s.gameQuery.genreId);
  const setSelectedGenreId = useGameQueryStore((s) => s.setGenreId);

  if (isLoading) {
    return <GenreListSkeleton />;
    //return <Spinner />;
  }
  {
    error && null;
  }
  return (
    <>
      <Heading fontSize="2xl" marginBottom={5}>
        Genres
      </Heading>
      <List.Root>
        {data?.results.map((genre) => (
          <ListItem key={genre.id} paddingY="5px" listStyleType="none">
            <HStack>
              <Image
                objectFit="cover"
                src={getCroppedImageUrl(genre.image_background)}
                boxSize="32px"
                borderRadius={8}
              />

              <Button
                height="auto"
                flex={1}
                justifyContent="flex-start"
                whiteSpace="normal"
                textAlign="left"
                variant={selectedGenreId === genre.id ? "subtle" : "ghost"}
                fontWeight={selectedGenreId === genre.id ? "bold" : "normal"}
                fontSize="lg"
                onClick={() => setSelectedGenreId(genre.id)}
              >
                {genre.name}
              </Button>
            </HStack>
          </ListItem>
        ))}
      </List.Root>
    </>
  );
};

export default GenreList;
