import { StyleSheet } from "react-native";

const SearchStyle= StyleSheet.create(
    {
        TextInput:{
 
            flex:1,
            marginLeft:8,
            borderRadius:20,
            height:"100%",
            fontFamily:"Inter",
            fontSize:14,
            lineHeight:14,
            color: '#686C7A'
            
        },
        container:{
            flexDirection:"row",
            alignItems: "center",
            paddingHorizontal:16,
            backgroundColor:"#F3F5F9",
            height:50,
            borderRadius:20,
            marginHorizontal:2,
            

        },
       
    }
)
export default  SearchStyle;