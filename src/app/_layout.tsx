import { Stack } from "expo-router";
import { FeedingProvider } from "../context/feedingContext";

const RootLayout= ()=> {
  return (
    <FeedingProvider>
  <Stack />
  </FeedingProvider>
  )
}

export default RootLayout;