import { StyleSheet } from "react-native";
import { Colors } from "../theme/colors";
import {Spacing} from "../theme/spacing";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.ir,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: Colors.text,
  },

  label: {
    marginBottom: 5,
    color: Colors.text,
    fontWeight: "600",
  },

  photo: {
  width: "100%",
  height: 220,
  borderRadius: 16,
  marginBottom: Spacing.md,
},

photoRow: {
  flexDirection: "row",
  gap: Spacing.sm,
  marginBottom: Spacing.ir,
},

backText: {
  color: Colors.primary,
  fontWeight: "600",
  marginBottom: Spacing.md,
},

editButton: {
  backgroundColor: Colors.secondary,
  padding: Spacing.si,
  borderRadius: 12,
  alignItems: "center",
  marginBottom: Spacing.md,
},

editButtonText: {
  color: Colors.primary,
  fontWeight: "600",
},

horseName: {
  fontSize: 24,
  fontWeight: "bold",
  color: Colors.text,
  marginBottom: Spacing.md,
},

infoCard: {
  backgroundColor: Colors.white,
  borderRadius: 16,
  paddingHorizontal: Spacing.md,
  borderWidth: 1,
  borderColor: Colors.border,
  marginBottom: Spacing.md,
},

infoRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  paddingVertical: Spacing.si,
  borderBottomWidth: 1,
  borderBottomColor: Colors.border,
},

infoRowLast: {
  borderBottomWidth: 0,
},

infoLabel: {
  color: Colors.muted,
},

infoValue: {
  color: Colors.text,
  fontWeight: "600",
},
});

export default styles;