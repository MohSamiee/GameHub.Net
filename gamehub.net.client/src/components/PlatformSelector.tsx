import { Button, Menu, MenuTrigger } from "@chakra-ui/react";
import { BsChevronBarDown } from "react-icons/bs";
import usePlatform from "../hooks/usePlatform";
import usePlatforms from "../hooks/usePlatforms";
import useGameQueryStore from "../store";

const PlatformSelector = () => {
  const { data, error } = usePlatforms();

  const platformId = useGameQueryStore((s) => s.gameQuery.platformId);
  const selectedPlatformName = usePlatform(platformId);
  const setPlatformId = useGameQueryStore((s) => s.setPlatformId);
  if (error) return null;
  return (
    <Menu.Root>
      <MenuTrigger asChild>
        <Button variant="surface">
          {selectedPlatformName?.name || "Platforms"}
          <BsChevronBarDown />
        </Button>
      </MenuTrigger>
      <Menu.Positioner>
        <Menu.Content>
          {data?.results.map((p) => (
            <Menu.Item onClick={() => setPlatformId(p.id)} value={p.slug}>
              {p.name}
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  );
};

export default PlatformSelector;
