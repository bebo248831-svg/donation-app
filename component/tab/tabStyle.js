import { StyleSheet } from "react-native";

const tabStyle = StyleSheet.create({
  tab: {
    justifyContent: "center",
    paddingHorizontal: 24,
    height: 55,
    borderRadius: 50,
    alignItems: "center",
  },

  activeTab: {
    backgroundColor: "#2979F2", // الأزرق
  },

  inactiveTab: {
    backgroundColor: "#E3E6EB", // الرمادي الفاتح
  },

  title: {
    fontFamily: "Inter",
    fontWeight: "500",
    fontSize: 16,
    lineHeight: 19,
    textAlign: "center",
    color: "#fff",
  },

  inactiveTitle: {
    color: "#637084", // رمادي غامق واضح على الرمادي الفاتح
  },
});

export default tabStyle