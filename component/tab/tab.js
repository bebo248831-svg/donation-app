import React from "react";
import { Pressable, Text } from "react-native";
import PropTypes from "prop-types";
import tabStyle from "./tabStyle";

const Tab = (props) => {

  return (
    <Pressable
      style={[
        tabStyle.tab,
        { paddingHorizontal: 25 }, // 👈 ثابت — الحل النهائي للهز
        props.isInactive ? tabStyle.inactiveTab : tabStyle.activeTab,
      ]}
      onPress={() => props.onPress(props.tabId)}
    >
      <Text
        style={[
          tabStyle.title,
          props.isInactive && tabStyle.inactiveTitle
        ]}
      >
        {props.title}
      </Text>
    </Pressable>
  );
};

Tab.defaultProps = {
  isInactive: false,
  onPress: () => {},
};

Tab.propTypes = {
  tabId: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  isInactive: PropTypes.bool,
  onPress: PropTypes.func,
};

export default Tab;