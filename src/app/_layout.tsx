import { Stack } from "expo-router";
import { FeedingProvider } from "../context/FeedingContext";
import { HorseProvider } from "../context/HorseContext";

const RootLayout = () => {
  return (
    <HorseProvider>
    <FeedingProvider>
      <Stack />
    </FeedingProvider>
    </HorseProvider>
  );
};

export default RootLayout;
