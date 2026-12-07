import { Stack } from "expo-router";
import { FeedingProvider } from "../context/FeedingContext";

const RootLayout = () => {
  return (
    <FeedingProvider>
      <Stack />
    </FeedingProvider>
  );
};

export default RootLayout;
