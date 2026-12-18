import { StyleSheet } from "react-native";
import { Colors } from "../theme/colors";
import { Spacing } from "../theme/spacing";

// Styles für das allgemeine Formular (Futter, später auch Pferd)
const styles = StyleSheet.create({
  container: {
    paddingBottom: Spacing.xl,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: Spacing.md,
  },

  label: {
  fontSize: 14,
  fontWeight: "600",
  color: Colors.muted,
  marginBottom: Spacing.xs,
},

  input: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.si,
    fontSize: 16,
    color: Colors.text,
    marginBottom: Spacing.si,
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: Spacing.sm,
  },

  button: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: 12,
    alignItems: "center",
  },

  cancelButton: {
    backgroundColor: Colors.secondary,
    marginRight: Spacing.sm,
  },

  saveButton: {
    backgroundColor: Colors.primary,
    marginLeft: Spacing.sm,
  },

  cancelText: {
    color: Colors.primary,
    fontWeight: "600",
  },

  saveText: {
    color: Colors.white,
    fontWeight: "600",
  },
});

export default styles;
