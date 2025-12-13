import React from "react";
import { Pressable, Text } from "react-native";
import PropTypes from "prop-types";
import ButtonStyle from "./ButoonStyle";


const Button = (props) => {
 
  
  return (
    <Pressable
      style={({ pressed }) => [
        ButtonStyle.Button,
        props.disabled && ButtonStyle.disabled,
        pressed && { backgroundColor: "#1A64D8" }, 
      ]}
      disabled={props.isDisabled}
      onPress={props.onPress}
    >
      <Text 
     
      
      style={ButtonStyle.text}>{props.title}</Text>
    </Pressable>
  );
    }

    

Button.defaultProps = {
  isDisabled: false,
  onPress: () => {},
};

Button.propTypes = {
  title: PropTypes.string.isRequired,
  isDisabled: PropTypes.bool,
  onPress: PropTypes.func,
};

export default Button;