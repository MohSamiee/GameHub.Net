import { Box, GridItem, Heading, SimpleGrid, Spinner } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import ExpandableText from "../components/ExpandableText";
import GameAttributes from "../components/GameAttributes";
import useGame from "../hooks/useGame";
import GameTrailer from "../components/GameTrailer";
import GameScrrenshot from "../components/GameScrrenshot";
import GameCommunityStats from "../components/GameCommunityStats";
import RatingDistributionStat from "../components/RatingDistributionStat";
import GameStores from "../components/GameStore";

const GameDetailPage = () => {
  const { slug } = useParams();
  const { data: game, isLoading, error } = useGame(slug!);
  if (isLoading) return <Spinner />;
  if (error || !game) throw error;
  return (
    <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
      <GridItem>
        <Heading as="h1" fontSize="5xl" marginBottom={5}>
          {game.name}
        </Heading>
        <GameCommunityStats game={game} />
        <Box padding={3}>
          <RatingDistributionStat game={game} />
        </Box>
        <ExpandableText>{game.description_raw}</ExpandableText>
        <GameAttributes game={game} />
      </GridItem>
      <GridItem>
        <GameTrailer gameId={game.id} />
        <GameScrrenshot gameId={game.id} />
        <GameStores game={game} />
      </GridItem>
    </SimpleGrid>
  );
};

export default GameDetailPage;
