import { StyleSheet } from "react-native";
import { Colors } from "../theme/colors";
import {Spacing} from "../theme/spacing";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  heroImage: {
    width: "100%",
    height: 220,
    resizeMode: "contain",
  },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    marginTop: -10,
  },
  menuCard: {
  width: "47%",
  backgroundColor: Colors.white,
  borderRadius: 18,

  paddingVertical: 20,

  alignItems: "center",

  marginBottom: 14,
},

  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: Colors.primary,
    textAlign: "center",
    marginBottom: 8,
    marginTop:20,
  },

  slogan: {
    fontSize: 15,
    textAlign: "center",
    color: Colors.muted,
    marginBottom: 30,
  },

  input: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,

    borderWidth: 1,
    borderColor: "#E9E2DB",
  },
  errorText: {
  color: Colors.danger,
  marginBottom: Spacing.sm,
  textAlign: "center",
},

  loginButton: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    paddingVertical: 15,
    marginTop: 8,
  },

  loginButtonText: {
    color: Colors.white,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  registerText: {
    textAlign: "center",
    color: Colors.muted,
    marginTop: 24,
    marginBottom: 12,
  },

  registerButton: {
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 20,
    paddingVertical: 15,
  },

  registerButtonText: {
    color: Colors.primary,
    textAlign: "center",
    fontWeight: "bold",
  },
});

export default styles;