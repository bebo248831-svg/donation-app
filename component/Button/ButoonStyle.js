import { StyleSheet } from "react-native";


const ButtonStyle = StyleSheet.create({

    Button:{
        backgroundColor:'#2979F2',
       justifyContent:"center",
        height : 55, 
            borderRadius:50,
        

    },
    disabled :{
        opacity: 0.5
    },



    text: {
        fontFamily:"Inter",
        fontWeight:"500",
        fontSize : 16 ,
        lineHeight  : 19 ,
        color : "#FFFFFF",
        textAlign:"center",



    }




});

export default ButtonStyle;