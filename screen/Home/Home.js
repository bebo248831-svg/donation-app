import React, { useEffect, useState } from "react";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  View,
  Text,
  Image,
  Pressable,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

import { useSelector, useDispatch, shallowEqual } from "react-redux";

import firestore from "@react-native-firebase/firestore";

import Header from "../../component/header/Header";
import Tab from "../../component/tab/tab";
import Search from "../../component/search/Search";
import style from "./style";

import { updateSelectedCategoryId } from "../../redux/reducer/Categories";

import SingleDonationItem from "../../component/singleDonation/singleDonation";

import { auth } from "../../firbase";


const Home = ({ navigation }) => {

  const dispatch = useDispatch();

  // Redux data
  const user = useSelector(state => state.user, shallowEqual);

  const categories = useSelector(
    state => state.categories,
    shallowEqual
  );

  // Firestore data
  const [allCategories, setAllCategories] = useState([]);

  const [allDonations, setAllDonations] = useState([]);

  const [donationItems, setDonationItems] = useState([]);

  // Pagination
  const [categoryPage, setCategoryPage] = useState(1);

  const [categoryList, setCategoryList] = useState([]);

  const [isLoadingCategories, setIsLoadingCategories] = useState(false);

  // Loading
  const [isLoadingDonations, setIsLoadingDonations] = useState(true);

  const PageSize = 4;


  // Logout
  const handleLogout = async () => {
    try {
      await auth().signOut();

      navigation.replace("Login");

    } catch (error) {
      console.log("Logout failed:", error);
    }
  };


  // Fetch Categories with Real-Time Updates
  useEffect(() => {

    const unsubscribe = firestore()
      .collection("categories")
      .orderBy("categoryId", "asc")
      .onSnapshot(
        snapshot => {

          const data = snapshot.docs
            .map(doc => ({
              ...doc.data(),

              documentId: doc.id,

              categoryId: Number(doc.data().categoryId),
            }))
            .filter(item => item.isActive !== false);

          setAllCategories(data);

        },

        error => {
          console.log("Categories listener error:", error);
        }
      );

    // Stop listening when Home unmounts
    return () => unsubscribe();

  }, []);


  // Fetch Donations with Real-Time Updates
  useEffect(() => {

    const unsubscribe = firestore()
      .collection("donations")
      .onSnapshot(
        snapshot => {

          const data = snapshot.docs.map(doc => {

            const donation = doc.data();

            return {
              ...donation,

              donationItemId: doc.id,

              categoryId: Number(donation.categoryId),

              price: String(donation.price ?? "0"),

              image: donation.image || donation.imageUrl || "",
            };

          });

          setAllDonations(data);

          setIsLoadingDonations(false);

        },

        error => {

          console.log("Donations listener error:", error);

          setIsLoadingDonations(false);

        }
      );

    // Stop listening when Home unmounts
    return () => unsubscribe();

  }, []);


  // Filter Donations by Selected Category
  useEffect(() => {

    const filteredItems = allDonations.filter(
      item =>
        item.categoryId === Number(categories.selectedCategoryId)
    );

    setDonationItems(filteredItems);

  }, [categories.selectedCategoryId, allDonations]);


  // Pagination Function
  const pagination = (items, pageNumber, pageSize) => {

    const startIndex = (pageNumber - 1) * pageSize;

    const endIndex = startIndex + pageSize;

    if (!items || startIndex >= items.length) {
      return [];
    }

    return items.slice(startIndex, endIndex);

  };


  // Load First Page of Categories
  useEffect(() => {

    const firstPageData = pagination(
      allCategories,
      1,
      PageSize
    );

    setCategoryList(firstPageData);

    setCategoryPage(2);

  }, [allCategories]);


  // Load More Categories
  const loadMoreCategories = () => {

    if (isLoadingCategories) return;

    if (
      categoryPage > Math.ceil(allCategories.length / PageSize)
    ) {
      return;
    }

    setIsLoadingCategories(true);

    const newData = pagination(
      allCategories,
      categoryPage,
      PageSize
    );

    if (newData.length > 0) {

      setCategoryList(prev => [...prev, ...newData]);

      setCategoryPage(prev => prev + 1);

    }

    setIsLoadingCategories(false);

  };


  // Select Category
  const handleSelectCategory = id => {

    dispatch(updateSelectedCategoryId(id));

  };


  // Render Category
  const renderCategory = ({ item }) => (

    <View style={style.Categoriesitem}>

      <Tab
        tabId={item.categoryId}

        title={item.name}

        isInactive={
          item.categoryId !== Number(categories.selectedCategoryId)
        }

        onPress={handleSelectCategory}
      />

    </View>

  );


  // Selected Category Information
  const selectedCategory = allCategories.find(
    cat =>
      cat.categoryId === Number(categories.selectedCategoryId)
  );


  return (

    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "white",
        paddingHorizontal: 24,
      }}
    >

      {/* Logout Button */}
      <TouchableOpacity
        onPress={handleLogout}
        style={{
          alignSelf: "flex-end",
          paddingVertical: 8,
          backgroundColor: "#156CF7",
          paddingHorizontal: 15,
          borderRadius: 10,
          marginBottom: 2,
        }}
      >

        <Text style={{ color: "#fff", fontSize: 15 }}>
          Logout
        </Text>

      </TouchableOpacity>


      <FlatList

        showsHorizontalScrollIndicator={false}

        data={[]}

        renderItem={null}

        ListHeaderComponent={

          <>

            {/* Header */}
            <View style={style.header}>

              <View style={{ flexDirection: "column" }}>

                <Text style={style.headerInfotext}>
                  Hello,
                </Text>

                <View style={style.username}>

                  <Header title={(user.fullName || "User") + " 👋"} />

                </View>

              </View>

              <Image
                source={user.profilimage}
                style={style.image}
                resizeMode="contain"
              />

            </View>


            {/* Search */}
            <View style={style.searchbox}>

              <Search />

            </View>


            {/* Main Image */}
            <Pressable style={style.pressableimagecontiner}>

              <Image
                source={require("../../assets/image/photo_2.jpg")}
                style={style.imagecontiner}
                resizeMode="contain"
              />

            </Pressable>


            {/* Categories */}
            <Text style={style.Select}>
              Select Category
            </Text>


            <FlatList

              horizontal

              data={categoryList}

              keyExtractor={item => item.documentId}

              renderItem={renderCategory}

              showsHorizontalScrollIndicator={false}

              onEndReached={loadMoreCategories}

              onEndReachedThreshold={0.5}

              extraData={categories.selectedCategoryId}

            />


            {/* Donations */}
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "space-between",
                marginTop: 25,
                paddingBottom: 30,
              }}
            >

              {isLoadingDonations ? (

                <ActivityIndicator
                  size="large"
                  color="#477BEB"
                />

              ) : donationItems.length > 0 ? (

                donationItems.map(item => (

                  <View
                    key={item.donationItemId}
                    style={{
                      width: "48%",
                      marginBottom: 25,
                    }}
                  >

                    <SingleDonationItem

                      donationItemId={item.donationItemId}

                      onPress={() => {

                        navigation.navigate("DonationCard", {

                          categoriesInformation: selectedCategory,

                          donationItem: item,

                        });

                      }}

                      imageSource={item.image}

                      price={parseFloat(item.price)}

                      badgeTitle={selectedCategory?.name ?? ""}

                      donationTitle={item.name}

                    />

                  </View>

                ))

              ) : (

                <Text
                  style={{
                    textAlign: "center",
                    marginVertical: 20,
                  }}
                >
                  No donations found in this category.
                </Text>

              )}

            </View>

          </>

        }

      />

    </SafeAreaView>

  );

};


export default Home;