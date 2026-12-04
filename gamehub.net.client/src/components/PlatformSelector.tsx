import { Button, Menu, MenuTrigger } from "@chakra-ui/react";
import { BsChevronBarDown } from "react-icons/bs";
import usePlatforms, { type Platform } from "../hooks/usePlatforms";
interface Props {
  onSelectPlatform: (platform: Platform) => void;
  selectedPlatformId?: number;
}
const PlatformSelector = ({ onSelectPlatform, selectedPlatformId }: Props) => {
  const { data, error } = usePlatforms();
  const { data: platforms } = usePlatforms();
  const selectedPlatformName = platforms?.results.find(
    (p) => p.id === selectedPlatformId,
  );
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
            <Menu.Item onClick={() => onSelectPlatform(p)} value={p.slug}>
              {p.name}
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  );
};

export default PlatformSelector;
