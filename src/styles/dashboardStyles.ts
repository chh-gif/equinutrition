
import { StyleSheet } from "react-native";
import { Colors } from "../theme/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  greeting: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#A65F48",
  },

  subtitle: {
    fontSize: 16,
    color: Colors.muted,
    marginTop: 5,
    marginBottom: 22,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#A65F48",
    marginBottom: 14,
  },

  horseCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 10,
    margin: 6,
    marginBottom: 14,
    elevation: 3,
  },

  horseImage: {
    width: "100%",
    height: 125,
    borderRadius: 13,
  },

 horseName: {
  fontSize: 20,
  fontWeight: "bold",
  color: "#A65F48",
  marginTop: 12,
  marginLeft: 4,
},

horseBreed: {
  fontSize: 13,
  fontWeight: "500",
  color: "#8C8179",
  marginTop: 4,
  marginLeft: 4,
},

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 5,
  },

  menuCard: {
    width: "48%",
    backgroundColor: "#F6E5DA",
    borderRadius: 18,
    paddingVertical: 20,
    alignItems: "center",
    marginBottom: 14,
  },

  menuIcon: {
    fontSize: 28,
    marginBottom: 8,
  },

  menuTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#A65F48",
  },

  todayCard: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 18,
    marginTop: 5,
    marginBottom: 20,
    elevation: 2,
  },

  todayTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#A65F48",
  },

  todayText: {
    fontSize: 14,
    color: Colors.muted,
    marginTop: 6,
  },

  bottomHero: {
    display: "none",
  },
});

export default styles;
