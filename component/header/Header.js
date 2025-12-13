import React from "react";
import PropTypes from "prop-types";
import { View, Text, StyleSheet } from "react-native";
import styles from "./Header/style";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";




const Header = (props) => {
  const styleToApply = () => {
    switch (props.type){
      case 1 :
        return styles.title

        case 2 :
          return styles.title2

          case 3 :
            return styles.title3

            default : 
            return  styles.title
      
    
  

    }
  }
  return (
    <View style={styles.container} >
      
      <Text style={[styleToApply(), props.color &&{color:props.color}]}>
        {props.title}</Text>
   
    </View>
  );
};

Header.defaultProps = {
  title: "",
  type: 1,
  color : '#000000'

};

Header.propTypes = {
  title: PropTypes.string,
  type: PropTypes.number,
  color:PropTypes.string,
};



export default Header;