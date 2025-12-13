import PropTypes from "prop-types";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import React from "react";
import { Pressable } from "react-native";
import Style from "./style"

const Backbutton = (props) => {
  return (
    <Pressable
    style=
    {Style.contanier}
     onPress={() => props.onPress()}>
      <FontAwesomeIcon icon={faArrowLeft} />
    </Pressable>
  );
};

Backbutton.defaultProps = {
    onPress: () => {},
   
  };
  

Backbutton.propTypes = {
  onPress: PropTypes.func.isRequired,
};

export default Backbutton;
