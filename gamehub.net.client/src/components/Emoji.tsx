import { Image, type ImageProps } from "@chakra-ui/react";
import bullEye from "../assets/bullseye.png";
import thumbsUp from "../assets/like.webp";
import meh from "../assets/meh.png";
import skip from "../assets/skip.png";
import { ratingMap } from "../data/ratingMap";

interface Props {
  rating: number;
}

const Emoji = ({ rating }: Props) => {
  if (rating < 1) return null;
  const emojiMap: { [key: number]: ImageProps } = {
    1: {
      src: skip,
      alt: ratingMap.find((r) => r.value === 1)?.slug,
      boxSize: "25px",
    },
    3: {
      src: meh,
      alt: ratingMap.find((r) => r.value === 3)?.slug,
      boxSize: "25px",
    },
    4: {
      src: thumbsUp,
      alt: ratingMap.find((r) => r.value === 4)?.slug,
      boxSize: "25px",
    },
    5: {
      src: bullEye,
      alt: ratingMap.find((r) => r.value === 5)?.slug,
      boxSize: "35px",
    },
  };
  return <Image {...emojiMap[rating]} />;
};

export default Emoji;
