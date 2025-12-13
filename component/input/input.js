import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, TextInput } from "react-native";
import { View, Text } from "react-native";
import PropTypes from "prop-types";
import styles from "./style";

const Input = (props) => {
  const [value, setvalue] = useState("");

  return (
    
        <View>
          <Text style={styles.label}>
            {props.label}  </Text>

            <TextInput
            secureTextEntry={props.secureTextEntry}
            keyboardType={props.keyboardType}
            style={styles.input}
            value={props.value}
            onChangeText={
            (value) =>{

            setvalue(value);
            props.onChangeText(value);
            }
            }
            placeholder={props.placeHolder ? props.placeHolder : null}
            />
        </View>
     
  );
};

Input.defaultProps = {
  label: "",
  placeHolder: "",
  onChangeText : () => {},
  keyboardType :"defult",
  secureTextEntry: false

};
Input.propTypes = {
  label: PropTypes.string,
  placeHolder: PropTypes.string,
  onChangeText: PropTypes.func,
  keyboardType: PropTypes.string,
  secureTextEntry: PropTypes.bool,
};


export default Input;






