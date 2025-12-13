import React from "react";
import { View, Image, Text, Pressable } from "react-native";
import PropTypes from "prop-types";
import StyleSingleDonation from "./Style";
import Badge from "../../component/Badge/Badge";

const SingleDonationItem = (props) => {
  return (
    <Pressable
   
     onPress={() =>{props.onPress(props.donationItemId)}}
       >
      <View >
        <View style={StyleSingleDonation.badge}>
          <Badge title={props.badgeTitle} />
        </View>

        <Image
          resizeMode={"cover"}
          source={{uri: props.imageSource}}
          style={StyleSingleDonation.image}
        />
      </View>

      {/* تجميع العنوان والسعر داخل نفس الـ View */}
      <View style={StyleSingleDonation.textContainer}>
        <Text style={StyleSingleDonation.title}>{props.donationTitle}</Text>
        <Text style={StyleSingleDonation.price}>${props.price.toFixed(2)}</Text>
      </View>
    </Pressable>
  );
};

SingleDonationItem.defaultProps = {
  onPress: () => {},
 
};

SingleDonationItem.propTypes = {
  donationItemId:PropTypes.number.isRequired,
  imageSource: PropTypes.string.isRequired,
  badgeTitle: PropTypes.string.isRequired,
  donationTitle: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  onPress:PropTypes.func,
};

export default SingleDonationItem;