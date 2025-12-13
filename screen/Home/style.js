import { StyleSheet } from "react-native"


const style = StyleSheet.create({
    text:{
        fontSize:40,
        color:"red"

    },
    header:{
        marginTop: 20,
        marginHorizontal: 5,
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-between",

    },
    headerInfotext:{
        fontFamily:"Inter",
        fontSize: 16,
        lineHeight : 15, 
        fontWeight: '400' , 
        color : '#636776',
        marginLeft: 12,


    },
    username:{
        marginTop: 1, 
    

        
    }
    ,
    image:{
        width: 70,
        height: 70, 
    

    },
    pressableimagecontiner:{

        
        marginTop: 20,
        
    },



    imagecontiner:{
        width: "100%",
        height: 170, 
    


    },
    Select:{
        fontSize: 18,
        fontFamily:"Inter",
        color:"#022150",
        fontWeight:"700",
        
         marginTop: 13,
    },
    Categories:{
        marginLeft: 2,
        marginTop:15,


    },
    Categoriesitem:{
        marginRight: 10,
    },

    donationcategory:{
        marginTop: 20,
        marginHorizontal:24,
    


    }
})








export default style;