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
    color: Colors.primary,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.primary,
    marginBottom: 12,
  },

  horseList: {
    paddingBottom: 20,
    paddingRight: 10,
  },

  horseCard: {
    width: 235,
    height: 100,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.secondary,
    borderRadius: 18,
    padding: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: Colors.primary,
  },

  horseImage: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 2,
    borderColor: Colors.primary,
  },

  horseInfo: {
    flex: 1,
    marginLeft: 12,
  },

  horseName: {
    fontSize: 19,
    fontWeight: "bold",
    color: Colors.primary,
  },

  horseBreed: {
    fontSize: 14,
    color: Colors.primary,
    marginTop: 4,
  },

  horseLink: {
    fontSize: 12,
    color: Colors.primary,
    marginTop: 8,
    fontWeight: "600",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 5,
  },

  menuCard: {
    width: "48%",
    backgroundColor: Colors.white,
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
    color: Colors.primary,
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
    color: Colors.primary,
  },

  todayText: {
    fontSize: 14,
    color: Colors.muted,
    marginTop: 6,
  },

dashboardHero: {
  height: 140,
  overflow: "hidden",
  alignSelf: "stretch",
  marginHorizontal: -20,
  marginTop: -24,
  marginBottom: 18,
},

dashboardHeroImage: {
  position: "absolute",
  bottom: 0,
  width: "100%",
  height: 260,
},



  horseListWrapper: {
  flexGrow: 0,
  height: 115,
},
});

export default styles;