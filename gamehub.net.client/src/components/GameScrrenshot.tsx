import { Image, SimpleGrid } from "@chakra-ui/react";
import useScreenshot from "../hooks/useScreenshots";

interface Props {
  gameId: number;
}
const GameScrrenshot = ({ gameId }: Props) => {
  const { data: images, isLoading, error } = useScreenshot(gameId);
  if (isLoading) return null;
  if (error) throw error;

  return (
    <SimpleGrid
      columns={{
        base: 1,
        md: 2,
      }}
      gap={2}
    >
      {images?.results?.map((i) => (
        <Image key={i.id} src={i.image} />
      ))}
    </SimpleGrid>
  );
};

export default GameScrrenshot;
