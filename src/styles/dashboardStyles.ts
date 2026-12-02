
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
  fontSize: 20,
  fontWeight: "bold",
  color: "#A65F48",
  marginBottom: 12,
},

horseList: {
  paddingBottom: 20,
  paddingRight: 10,
},

horseCard: {
  width: 255,
  minHeight: 112,
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#F8E9DF",
  borderRadius: 20,
  padding: 12,
  marginRight: 12,
  borderWidth: 1,
  borderColor: "#EBD3C5",
},

horseImage: {
  width: 82,
  height: 82,
  borderRadius: 41,
  borderWidth: 2,
  borderColor: "#E9C8B6",
},

horseInfo: {
  flex: 1,
  marginLeft: 12,
},

horseName: {
  fontSize: 19,
  fontWeight: "bold",
  color: "#A65F48",
},

horseBreed: {
  fontSize: 14,
  color: "#78675F",
  marginTop: 4,
},

horseLink: {
  fontSize: 12,
  color: "#A65F48",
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
