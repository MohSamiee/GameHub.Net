import { Button, Heading, Icon, SimpleGrid } from "@chakra-ui/react";
import type Game from "../entities/Game";
import {
  FaSteam,
  FaXbox,
  FaPlaystation,
  FaGooglePay,
  FaItchIo,
} from "react-icons/fa";
import { SiEpicgames, SiGogdotcom } from "react-icons/si";
import { BsNintendoSwitch } from "react-icons/bs";
import { IoLogoAppleAppstore } from "react-icons/io5";

import type { IconType } from "react-icons";
interface Props {
  game: Game;
}

const GameStores = ({ game }: Props) => {
  if (!game.stores?.length) return null;
  const iconMap: { [key: string]: IconType } = {
    steam: FaSteam,
    "playstation-store": FaPlaystation,
    "xbox-store": FaXbox,
    "apple-appstore": IoLogoAppleAppstore,
    gog: SiGogdotcom,
    nintendo: BsNintendoSwitch,
    xbox360: FaXbox,
    "google-play": FaGooglePay,
    itch: FaItchIo,
    "epic-games": SiEpicgames,
  };

  const stores = game.stores;
  return (
    <>
      <Heading size="md" marginY={4}>
        Where to buy
      </Heading>

      <SimpleGrid columns={2} gap={3}>
        {stores.map(({ store }) => {
          const StoreIcon = iconMap[store.slug];
          return (
            <Button key={store.id} variant="subtle" asChild color="gray.500">
              <a
                href={`https://${store.domain}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {store.name}
                {StoreIcon && (
                  <Icon>
                    <StoreIcon />
                  </Icon>
                )}
              </a>
            </Button>
          );
        })}
      </SimpleGrid>
    </>
  );
};

export default GameStores;
