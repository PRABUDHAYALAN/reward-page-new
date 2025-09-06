import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
  Platform,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router"; // ✅ use expo-router

const { width } = Dimensions.get("window");
const cardWidth = (width - 48) / 2; // 2-column layout

// ✅ Active coupons
const activeCoupons = [
  { id: "1", type: "image", image: require("../../assets/food-icon.png") },
  {
    id: "2",
    type: "text",
    title: "Get 20% Off",
    desc: "On Your First Car Wash",
    button: "Redeem Now",
    image: require("../../assets/car-wash-icon.png"),
  },
  {
    id: "3",
    type: "text",
    title: "Get 15% Off",
    desc: "On FASTag Recharge",
    button: "Redeem Now",
    image: require("../../assets/fastag-icon.png"),
  },
  { id: "4", type: "image", image: require("../../assets/coffee-icon.png") },
  { id: "5", type: "image", image: require("../../assets/fuel-icon.png") },
  {
    id: "6",
    type: "text",
    title: "Get 10% Off",
    desc: "On Your Parking",
    button: "Redeem Now",
    image: require("../../assets/parking-icon.png"),
  },
  {
    id: "7",
    type: "text",
    title: "Get 1 Lipstick ...",
    desc: "Valid Till:22 Nov 2024",
    button: "Redeem Now",
    image: require("../../assets/myglamm-icon.png"),
  },
];

// ✅ Expired coupons
const expiredCoupons = [
  {
    id: "8",
    type: "text",
    title: "Get 15% Off",
    desc: "On FASTag Recharge",
    button: "Expired",
    image: require("../../assets/fastag-icon.png"),
  },
  {
    id: "9",
    type: "text",
    title: "Get 20% Off",
    desc: "On Your First Car Wash",
    button: "Expired",
    image: require("../../assets/car-wash-icon.png"),
  },
];

export default function CouponsScreen() {
  const [activeTab, setActiveTab] = useState("Active");
  const router = useRouter(); // ✅ define router

  const renderCoupon = ({ item }: any) => {
    const isExpired = item.button === "Expired";

    if (item.type === "image") {
      return (
        <View style={[styles.card, styles.imageCard]}>
          <Image source={item.image} style={styles.coverImage} resizeMode="cover" />
        </View>
      );
    }

    return (
      <View style={[styles.card, { opacity: isExpired ? 0.5 : 1 }]}>
        <Image source={item.image} style={styles.icon} resizeMode="contain" />
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.desc}>{item.desc}</Text>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: isExpired ? "#ccc" : "#0DBD90" }]}
          disabled={isExpired}
        >
          <Text style={styles.btnText}>{item.button}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Banner with back arrow */}
      <View style={styles.bannerContainer}>
        <Image
          source={require("../../assets/coupon-banner.png")}
          style={styles.banner}
          resizeMode="cover"
        />
        <TouchableOpacity
          onPress={() => router.back()}      // ✅ go back
          style={styles.backBtn}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "Active" && styles.activeTab]}
          onPress={() => setActiveTab("Active")}
        >
          <Text style={[styles.tabText, activeTab === "Active" && styles.activeTabText]}>
            Active
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "Expired" && styles.activeTab]}
          onPress={() => setActiveTab("Expired")}
        >
          <Text style={[styles.tabText, activeTab === "Expired" && styles.activeTabText]}>
            Expired
          </Text>
        </TouchableOpacity>
      </View>

      {/* Coupon List */}
      <FlatList
        data={activeTab === "Active" ? activeCoupons : expiredCoupons}
        renderItem={renderCoupon}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
      />
    </SafeAreaView>
  );
}

const TOP_OFFSET = Platform.OS === "android" ? (StatusBar.currentHeight || 0) + 6 : 10;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  bannerContainer: { position: "relative" },
  banner: { width: "100%", height: 140 },
  backBtn: {
    position: "absolute",
    top: TOP_OFFSET,
    left: 16,
   
    padding: 8,
    borderRadius: 20,
    zIndex: 10,         // ✅ ensure on top (iOS)
    elevation: 10,      // ✅ ensure on top (Android)
  },
  tabs: {
    flexDirection: "row",
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  tab: { flex: 1, alignItems: "center", paddingVertical: 12 },
  activeTab: { borderBottomWidth: 2, borderBottomColor: "#0DBD90" },
  tabText: { fontSize: 16, color: "#888" },
  activeTabText: { color: "#0DBD90", fontWeight: "600" },
  list: { padding: 16 },
  card: {
    width: cardWidth,
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
    alignItems: "center",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  imageCard: {
    padding: 0,
    overflow: "hidden",
    height: 170,
  },
  coverImage: { width: "100%", height: "100%" },
  icon: { width: 40, height: 40, marginBottom: 8 },
  title: { fontSize: 14, fontWeight: "bold", textAlign: "center" },
  desc: { fontSize: 12, color: "#555", marginVertical: 4, textAlign: "center" },
  btn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6, marginTop: 6 },
  btnText: { color: "#fff", fontWeight: "600", fontSize: 12 },
});
