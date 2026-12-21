import { StyleSheet } from "react-native";
import { Colors } from "../theme/colors";
import { Spacing } from "../theme/spacing";

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.muted,
    marginBottom: Spacing.xs,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.md,
  },

  dayButton: {
    width: 42,
    paddingVertical: Spacing.si,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: Colors.secondary,
  },

  dayButtonActive: {
    backgroundColor: Colors.primary,
  },

  dayText: {
    color: Colors.primary,
    fontWeight: "600",
  },

  dayTextActive: {
    color: Colors.white,
  },
});

export default styles;