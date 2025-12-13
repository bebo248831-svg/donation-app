
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Image, Pressable, FlatList } from "react-native";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import Header from "../../component/header/Header";
import Tab from "../../component/tab/tab";
import Search from "../../component/search/Search";
import style from "./style";
import { updateSelectedCategoryId } from "../../redux/reducer/Categories";
import SingleDonationItem from "../../component/singleDonation/singleDonation";
import { auth } from "../../firbase";
import { TouchableOpacity } from "react-native";



const Home = ({ navigation }) => {


  const handleLogout = async () => {
    if (auth().currentUser) {
      try {
        await auth().signOut();
        navigation.replace("Login");
      } catch (error) {
        console.log("Logout failed:", error);
      }
    } else {
      // لا يوجد مستخدم مسجل، فقط العودة للـ Login
      navigation.replace("Login");
    }
  };
  
  

  const dispatch = useDispatch();

  const user = useSelector(state => state.user, shallowEqual);
  const categories = useSelector(state => state.categories, shallowEqual);
  const Donation = useSelector(state => state.Donation, shallowEqual);

  const [donationItems, setDonationItems] = useState([]);
  const [categoryPage, setCategoryPage] = useState(1);
  const [categoryList, setCategoryList] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);

  const PageSize = 4;

  // دالة للـ pagination
  const pagination = (items, pageNumber, pageSize) => {
    const startIndex = (pageNumber - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    if (!items || startIndex >= items.length) return [];
    return items.slice(startIndex, endIndex);
  };

  // تحديث قائمة التبرعات عند تغيير الكاتيجوري
  useEffect(() => {
    if (!Donation.items) return;
    const filterItems = Donation.items.filter(item =>
      item.categoryIds.includes(Number(categories.selectedCategoryId))
    );
    setDonationItems(filterItems);
  }, [categories.selectedCategoryId, Donation.items]);

  // تحميل أول صفحة من الكاتيجوريات
  useEffect(() => {
    if (!categories.categories) return;
    const firstPageData = pagination(categories.categories, 1, PageSize);
    setCategoryList(firstPageData);
    setCategoryPage(2);
  }, [categories.categories]);

  // تحميل المزيد من الكاتيجوريات عند الوصول لنهاية القائمة
  const loadMoreCategories = () => {
    if (isLoadingCategories) return;
    setIsLoadingCategories(true);

    const newData = pagination(categories.categories, categoryPage, PageSize);
    if (newData.length > 0) {
      setCategoryList(prev => [...prev, ...newData]);
      setCategoryPage(prev => prev + 1);
    }
    setIsLoadingCategories(false);
  };

  const handleSelectCategory = id => {
    dispatch(updateSelectedCategoryId(id));
  };

  const renderCategory = ({ item }) => (
    <View style={style.Categoriesitem}>
      <Tab
        tabId={item.categoryId}
        title={item.name}
        isInactive={item.categoryId !== categories.selectedCategoryId}
        onPress={handleSelectCategory}
      />
    </View>
  );

  const selectedCategory = categories.categories?.find(
    cat => cat.categoryId === categories.selectedCategoryId
  );

 




  return (
   
   
   <SafeAreaView style={{ flex: 1, backgroundColor: "white", paddingHorizontal: 24 }}>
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
  <Text style={{ color: "#fff", fontSize: 15 }}>logout</Text>
</TouchableOpacity>


      <FlatList
      showsHorizontalScrollIndicator={false}

        ListHeaderComponent={
          <>
            {/* الهيدر */}
            <View style={style.header}>
              <View style={{ flexDirection: "column" }}>
                <Text style={style.headerInfotext}>Hello,</Text>
                <View style={style.username}>
                  <Header title={user.fullName+ "👋"} />
                </View>
              </View>
              <Image source={user.profilimage} style={style.image} resizeMode="contain" />
            </View>

            {/* البحث */}
            <View style={style.searchbox}>
              <Search />
            </View>

            {/* صورة رئيسية */}
            <Pressable style={style.pressableimagecontiner}>
              <Image
                source={require("../../assets/image/photo_2.jpg")}
                style={style.imagecontiner}
                resizeMode="contain"
              />
            </Pressable>

            {/* الكاتيجوريات */}
            <Text style={style.Select}>Select Category</Text>


<FlatList
              horizontal
              data={categoryList}
              keyExtractor={(item) => item.categoryId.toString()}
              renderItem={renderCategory}
              showsHorizontalScrollIndicator={false}
              onEndReached={loadMoreCategories}
              onEndReachedThreshold={0.5}
              extraData={categories.selectedCategoryId}
            />

            {/* التبرعات */}
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                marginTop: 25,
                paddingBottom: 30,
              }}
            >
           {donationItems.length > 0 ? (
  donationItems.map(item => {
    //  عم نجيب معلومات الكاتيجوري المحددة
    const categoriesInformation = categories.categories.find(
      cat => cat.categoryId === categories.selectedCategoryId
    );

    return (
      <View
        key={item.donationItemId}
        style={{ width: '48%', marginBottom: 25 }}
      >
        <SingleDonationItem
          donationItemId={item.donationItemId}
          onPress={() => {
            // تمرير بيانات المنتج مباشرة لصفحة DonationCard
            navigation.navigate("DonationCard", {
              categoriesInformation: categoriesInformation,
              donationItem: item
            });
          }}
          imageSource={item.image}
          price={parseFloat(item.price)}
          badgeTitle={categoriesInformation?.name ?? ""}
          donationTitle={item.name}
        />
      </View>
    );
  })
) : (
  <Text style={{ textAlign: "center", marginVertical: 20 }}>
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