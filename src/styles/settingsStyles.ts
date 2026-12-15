import { StyleSheet } from "react-native";
import { Colors } from "../theme/colors";
import { Spacing } from "../theme/spacing";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.ir,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 25,
  },

  settingItem: {
    backgroundColor: Colors.white,
    padding: Spacing.ir,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
borderColor: Colors.border,
  },

  settingTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text,
  },

  settingDescription: {
    marginTop: 4,
    color: Colors.muted,
    fontSize: 14,
  },
});

export default styles;