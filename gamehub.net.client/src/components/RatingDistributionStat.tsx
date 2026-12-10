import { Box, HStack, Text, type SystemStyleObject } from "@chakra-ui/react";
import { ratingMap } from "../data/ratingMap";
import type Game from "../entities/Game";
import Emoji from "./Emoji";
interface Props {
  game: Game;
}
const RatingDistributionStat = ({ game }: Props) => {
  const ratingLegendStyle = {
    borderWidth: "2px",
    borderColor: "transparent",
    borderRadius: "full",
    paddingX: 3,
    paddingY: 1,
    _hover: {
      borderColor: "gray.500",
    },
  } satisfies SystemStyleObject;
  if (game.totalRatingCount == 0) return null;
  return (
    <>
      <HStack
        width="full"
        height={12}
        gap={0}
        overflow="hidden"
        borderRadius={5}
      >
        {ratingMap.map((r) => {
          const count =
            game.ratings.find((rating) => rating.id === r.value)?.count ?? 0;
          const percent = game.totalRatingCount
            ? (count / game.totalRatingCount) * 100
            : 0;

          return (
            <Box
              key={r.value}
              bgColor={r.color}
              width={`${percent}%`}
              height="full"
              position="relative"
              overflow="hidden"
            >
              <Box position="absolute" bottom="-4px" left="-4px">
                <Emoji rating={percent <= 10 ? 0 : r.value} />
              </Box>
            </Box>
          );
        })}
      </HStack>
      <HStack gap={10} wrap="wrap" marginTop={3}>
        {ratingMap.map((r) => {
          const count =
            game.ratings.find((rating) => rating.id === r.value)?.count ?? 0;

          return (
            <HStack
              key={r.value}
              gap={2}
              fontSize="sm"
              css={ratingLegendStyle}
              columns={4}
            >
              <Box boxSize="10px" borderRadius="full" bgColor={r.color} />
              <Text fontWeight="bold">{r.description}</Text>
              <Text color="fg.muted">{count.toLocaleString()}</Text>
            </HStack>
          );
        })}
      </HStack>
    </>
  );
};

export default RatingDistributionStat;
