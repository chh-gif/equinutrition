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
    marginBottom: 20,
  },

  card: {
    backgroundColor: Colors.white,
    padding: Spacing.ir,
    borderRadius: 12,
    marginBottom: 12,
  },
  enableButton: {
  backgroundColor: Colors.primary,
  paddingVertical: Spacing.si,
  borderRadius: 12,
  alignItems: "center",
  marginBottom: Spacing.md,
},

enableButtonText: {
  color: Colors.white,
  fontWeight: "600",
},

  time: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.primary,
    marginBottom: 4,
  },

  description: {
    color: Colors.text,
    fontSize: 16,
  },
});

export default styles;