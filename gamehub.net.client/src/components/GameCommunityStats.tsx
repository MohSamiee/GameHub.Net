import {
  GridItem,
  HStack,
  SimpleGrid,
  type SystemStyleObject,
} from "@chakra-ui/react";
import DefinitionItem from "./DefinitionItem";
import Emoji from "./Emoji";
import type Game from "../entities/Game";
import { ratingMap } from "../data/ratingMap";
interface Props {
  game: Game;
}
const GameCommunityStats = ({ game }: Props) => {
  const dividerStyle = {
    borderStartWidth: "1px",
    borderColor: "border",
    paddingStart: 3,
  } satisfies SystemStyleObject;

  const ratingTitle =
    ratingMap.find((r) => r.value === game.rating_top)?.description ??
    "Unrated";

  return (
    <SimpleGrid columns={3} gap={3} marginBottom={5}>
      <GridItem css={dividerStyle}>
        <DefinitionItem
          term={
            <HStack gap={2}>
              <span>{ratingTitle}</span>
              <Emoji rating={game.rating_top} />
            </HStack>
          }
        >
          {game.totalRatingCount}
        </DefinitionItem>
      </GridItem>
    </SimpleGrid>
  );
};

export default GameCommunityStats;
