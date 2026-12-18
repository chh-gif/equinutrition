import { StyleSheet } from "react-native";
import { Colors } from "../theme/colors";
import { Spacing } from "../theme/spacing";

const styles = StyleSheet.create({
  button: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.si,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: Colors.white,
    fontWeight: "600",
  },
});

export default styles;