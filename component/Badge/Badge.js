import React from "react";
import { Pressable, Text } from "react-native";
import PropTypes from "prop-types";
import { useState, useRef } from "react";
import Styles from "./Badgestyle"
import { View } from "react-native";

const Badge = (props) => {
  const [width , sewidtht] = useState();
  const textRef = useRef (null);
  const paddingHorizanile = 10;
  const tabwidth = {
    width : paddingHorizanile* 2 + width
  }
  return (
    <View  style={[Styles.Badge , tabwidth]} >
      <Text 
    style ={Styles.text}
      onTextLayout={(event)  => {
        sewidtht(event.nativeEvent.lines[0].width);
      }}
      >
        {props.title}</Text>
    </ View>
  );
};



Badge.propTypes = {
  title: PropTypes.string.isRequired,
  
};

export default Badge;