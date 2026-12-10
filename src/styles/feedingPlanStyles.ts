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
    marginBottom: Spacing.md,
  },

  // Tabs: abgerundete Leiste, der aktive Tab ist gefüllt
  tabContainer: {
    flexDirection: "row",
    backgroundColor: Colors.secondary,
    borderRadius: 14,
    padding: Spacing.xs,
    marginBottom: Spacing.ir,
  },

  tabButton: {
    flex: 1,
    paddingVertical: Spacing.si,
    borderRadius: 10,
    alignItems: "center",
  },

  activeTabButton: {
    backgroundColor: Colors.primary,
  },

  tabText: {
    color: Colors.primary,
    fontWeight: "600",
  },

  activeTabText: {
    color: Colors.white,
  },

  // Liste
  list: {
    paddingBottom: Spacing.md,
  },

  // Eine Zeile als Karte
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },

  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },

  icon: {
    fontSize: 22,
  },

  rowContent: {
    flex: 1,
  },

  rowTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text,
  },

  rowDetail: {
    fontSize: 14,
    color: Colors.muted,
    marginTop: 2,
  },

  rowComment: {
    fontSize: 13,
    fontStyle: "italic",
    color: Colors.muted,
    marginTop: Spacing.xs,
  },

  deleteButton: {
    padding: Spacing.sm,
    marginLeft: Spacing.sm,
  },

  deleteIcon: {
    fontSize: 20,
  },

  // Button "Voeding toevoegen" unter der Liste
  addButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: Spacing.md,
    alignItems: "center",
    marginTop: Spacing.sm,
  },

  addButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  editButton: {
  padding: Spacing.sm,
},

editIcon: {
  fontSize: 20,
},

card: {
  backgroundColor: Colors.white,
  borderRadius: 16,
  padding: Spacing.md,
  marginBottom: Spacing.si,
  borderWidth: 1,
  borderColor: Colors.border,
},
cardHeader: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: Spacing.sm,
},
horseRow: {
  flexDirection: "row",
  alignItems: "center",
  borderTopWidth: 1,
  borderTopColor: Colors.border,
  paddingVertical: Spacing.sm,
},
horseName: {
  fontSize: 15,
  fontWeight: "600",
  color: Colors.text,
},
});

export default styles;
