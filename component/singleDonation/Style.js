import { StyleSheet } from "react-native";

const StyleSingleDonation = StyleSheet.create({
  image: {
    width: 150,
    height: 160,
    borderRadius:20,
  },

  badge: {
    position: "absolute",
    zIndex: 1,
    top: 13,
    left: 10,
  },

  textContainer: {
    alignItems: "center", 
    marginTop: 8,
  },

  title: {
    fontSize: 16,
    color: "#0A043C",
    fontWeight: "500",
    marginBottom: 2, 
    marginRight:20
  },

  price: {
    fontSize: 15,
    color: "#156CF7",
    fontWeight: "700",
    marginRight:90
  },

});


export default StyleSingleDonation;