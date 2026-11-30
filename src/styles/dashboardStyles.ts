import { StyleSheet } from "react-native";
import { Colors } from "../theme/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },

  greeting: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#204A5A",
  },

  subtitle: {
    fontSize: 16,
    color: Colors.muted,
    marginTop: 4,
    marginBottom: 20,
  },

 horseCard: {
  backgroundColor: Colors.white,
  borderRadius: 16,
  padding: 16,
  marginBottom: 20,
},

profileRow: {
  flexDirection: "row",
  alignItems: "center",
},

horseImage: {
  width: 70,
  height: 70,
  borderRadius: 35,
  marginRight: 15,
},

horseName: {
  fontSize: 22,
  fontWeight: "bold",
  color: "#204A5A",
},

horseBreed: {
  color: Colors.muted,
  marginTop: 4,
},


  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  menuCard: {
    width: "48%",
    backgroundColor: Colors.white,
    borderRadius: 16,
    paddingVertical: 24,
    alignItems: "center",
    marginBottom: 15,
  },

  menuIcon: {
    fontSize: 30,
    marginBottom: 8,
  },

  menuTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#204A5A",
  },

  todayCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 18,
    marginTop: 10,
  },

  bottomHero: {
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,

  width: "100%",
  height: 140,

  resizeMode: "cover",

  opacity: 0.6,
},

  todayTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#204A5A",
  },

  todayText: {
    color: Colors.muted,
    marginTop: 4,
  },
});

export default styles;