import { Stack } from "expo-router";
import { FeedingProvider } from "../context/FeedingContext";
import { HorseProvider } from "../context/HorseContext";
import{SafeAreaView} from "react-native-safe-area-context";

const RootLayout = () => {
  return (
    <HorseProvider>
    <FeedingProvider>
      <SafeAreaView style={{flex:1}} edges={["top"]}>
      <Stack screenOptions={{headerShown: false}}/>
      </SafeAreaView>
    </FeedingProvider>
    </HorseProvider>
  );
};

export default RootLayout;
