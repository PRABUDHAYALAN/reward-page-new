import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// Attach your asset paths here!
const trophyIcon = require('../../assets/trophy.png');
const pizzaHut = require('../../assets/pizza-hut-icon.png');
const kfc = require('../../assets/kfc-icon.png');
const fastag = require('../../assets/fastag-icon.png');
const amazon = require('../../assets/amazon-icon.png');
const nykaa = require('../../assets/nykaa-icon.png');
const spinIcon = require('../../assets/spin.png');
const couponIcon = require('../../assets/coupon.png');

// Your local asset for the point price icon
const pointIcon = require('../../assets/coin.png'); // <-- NEW: Your point icon asset

const rewards = [
  {
    id: "1",
    title: "Get ₹ 100 worth gift card on your pizza!",
    points: "10,000",
    image: pizzaHut,
    validity: "31 Dec 2025",
    howTo: ["Order from Pizza app", "Apply code at checkout"],
    terms: ["Valid on select stores", "Cannot be combined with other offers"],
  },
  {
    id: "2",
    title: "Get FLAT 4% off on your bill Value",
    points: "8,000",
    image: kfc,
    validity: "31 Dec 2025",
    howTo: ["Applicable on dining only", "Show voucher before billing"],
    terms: ["Minimum bill ₹500 required", "Cannot be clubbed with coupons"],
  },
  {
    id: "3",
    title: "Get 1000 ParkQwik points on FASTag recharge",
    points: "100",
    image: fastag,
    validity: "31 Dec 2025",
    howTo: ["Go to FASTag section", "Apply voucher while paying"],
    terms: ["Only for registered FASTag users"],
  },
  {
    id: "4",
    title: "Get amazon gift card worth ₹ 1000",
    points: "2,000",
    image: amazon,
    validity: "31 Dec 2025",
    howTo: ["Go to Amazon website/app", "Redeem at checkout"],
    terms: ["Only for select categories"],
  },
  {
    id: "5",
    title: "Get 1 Lipstick + Face & Eye Kit worth ₹ 834 at ₹ 1",
    points: "2,000",
    image: nykaa,
    validity: "22 Nov 2024",
    howTo: [
      "Choose the shade and add the product to your cart.",
      "Apply Promo Code.",
      "Avail the discount and proceed to pay.",
    ],
    terms: [
      "This offer is only applicable on the redirected link.",
      "Shipping charges of Rs. 198 applicable.",
      "To avoid shipping charges, cart value should be Rs. 199.",
      "Applicable on shades available on website.",
      "The customer needs to choose the shade and add products to the cart on",
      "Valid for one time use only."
    ],
  },
];

// Reward list item
const RewardItem = ({ item, onPress }) => (
  <TouchableOpacity style={styles.rewardItemContainer} activeOpacity={0.87} onPress={onPress}>
    <View style={styles.rewardItemLeft}>
      <View style={styles.iconCircle}>
        <Image source={item.image} style={styles.rewardIconImage} />
      </View>
      <Text style={styles.rewardItemDescription}>{item.title}</Text>
    </View>
    <View style={styles.rewardItemPoints}>
      {/* Replaced MaterialCommunityIcons with Image component for point icon */}
      <Image source={pointIcon} style={styles.pointIconSmall} />
      <Text style={styles.rewardItemPointsText}>{item.points}</Text>
    </View>
  </TouchableOpacity>
);

export default function RewardsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1EAE78" />
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity style={styles.headerIconWrapper} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Rewards</Text>
      </View>
      <ScrollView style={styles.scrollViewContent}>
        {/* ParkQwik Points Card */}
        <View style={styles.pointsCard}>
          <View style={styles.pointsCardTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.pointsCardTitle}>ParkQwik Points</Text>
              <View style={styles.pointsRow}>
                <Text style={styles.pointsValue}>5,500</Text>
                {/* Replaced MaterialCommunityIcons with Image component for coin icon */}
                <Image source={pointIcon} style={styles.coinIcon} />
              </View>
              <Text style={styles.pointsAvailable}>Available</Text>
            </View>
            <Image source={trophyIcon} style={styles.trophy} resizeMode="contain" />
          </View>
          {/* Stats row in rounded light green box */}
          <View style={styles.statsRowBox}>
            <View style={styles.statBlock}>
              <View style={styles.statLabelValueRow}>
                <Text style={styles.statLabel}>Earnings:</Text>
                <Text style={styles.statValue}>6,00,000</Text>
              </View>
            </View>
            <View style={styles.statsDivider} />
            <View style={styles.statBlock}>
              <View style={styles.statLabelValueRow}>
                <Text style={styles.statLabel}>Redeemed:</Text>
                <Text style={styles.statValue}>5,00,000</Text>
              </View>
            </View>
          </View>
        </View>
        {/* Action Buttons */}
       <View style={styles.actionButtonsContainer}>
  <TouchableOpacity
    style={styles.actionButton}
    onPress={() => router.push('/(tabs)/spinwin')}
  >
    <Image source={spinIcon} style={styles.actionButtonImage} />
    <Text style={styles.actionButtonText}>Spin & Win</Text>
    <Ionicons name="chevron-forward" size={18} color="#1EAE78" style={{ marginLeft: 2 }} />
  </TouchableOpacity>
  <TouchableOpacity
    style={styles.actionButton}
    onPress={() => router.push('/(tabs)/CouponsScreen')}
  >
    <Image source={couponIcon} style={styles.actionButtonImage} />
    <Text style={styles.actionButtonText}>Coupons</Text>
    <Ionicons name="chevron-forward" size={18} color="#1EAE78" style={{ marginLeft: 2 }} />
  </TouchableOpacity>
</View>

        {/* Buy using points section */}
        <Text style={styles.sectionTitle}>Buy using points</Text>
        <View style={styles.rewardsList}>
          {rewards.map((item) => (
            <RewardItem
              key={item.id}
              item={item}
              onPress={() =>
                router.push({
                  pathname: "/(tabs)/RewardDetailScreen",
                  params: {
                    title: item.title,
                    points: item.points,
                    validity: item.validity,
                    howTo: item.howTo?.join("|"),
                    terms: item.terms?.join("|"),
                  },
                })
              }
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollViewContent: { paddingBottom: 20 },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1EAE78',
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  headerIconWrapper: { paddingRight: 10 },
  headerText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  pointsCard: {
    backgroundColor: '#E8FAF5',
    borderRadius: 14,
    marginHorizontal: 13,
    marginTop: 18,
    marginBottom: 10,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  pointsCardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 0,
  },
  pointsCardTitle: {
    color: '#353535',
    fontWeight: '500',
    fontSize: 16.5,
    marginBottom: 2,
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pointsValue: {
    color: '#1EAE78',
    fontWeight: '500',
    fontSize: 24,
    marginRight: 4,
    marginTop: 2,
    marginBottom: 0,
  },
  coinIcon: {
    width: 35,  // Adjust size to match the image
    height: 35,
    marginBottom: -2,
    marginRight: 2,
    resizeMode: 'contain',
  },
  pointsAvailable: {
    fontSize: 9,
    color: '#1EAE78',
    fontWeight: '600',
    marginTop: 3,
    marginLeft: 14,
  },
  trophy: {
    width: 110,
    height: 116,
    marginLeft: 10,
    marginTop: -6,
  },
  statsRowBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    borderTopWidth: 1,
    borderTopColor: '#E9EFEF',
    paddingTop: 10,
    paddingBottom: 12,
    marginHorizontal: -18,
    paddingHorizontal: 15,
    marginTop: -15,
    marginBottom: 5,
    marginRight: -13,
    marginLeft: -13,
  },
  statBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabelValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    color: '#232323',
    fontSize: 12,
    fontWeight: '400',
    marginRight: 4,
  },
  statValue: {
    color: '#232323',
    fontWeight: '400',
    fontSize: 13.5,
  },
  statsDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#D8F2E6',
    alignSelf: 'center',
    marginHorizontal: 4,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 15,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8FAF5',
    borderRadius: 10,
    paddingVertical: 13,
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  actionButtonText: {
    color: '#1EAE78',
    fontSize: 14.2,
    fontWeight: 'bold',
    marginHorizontal: 3,
  },
  actionButtonImage: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
    marginRight: 6,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 16,
    marginTop: 25,
    marginBottom: 15,
  },
  rewardsList: {
    marginHorizontal: 8,
  },
  rewardItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 7,
  },
  rewardItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  iconCircle: {
   
    borderRadius: 17,
    width: 35,
    height: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  rewardIconImage: {
    width: 21,
    height: 21,
    borderRadius: 10.5,
    resizeMode: 'contain',
  },
  rewardItemDescription: {
    fontSize: 14.2,
    color: '#333',
    flexShrink: 1,
  },
  rewardItemPoints: {
    flexDirection: 'row',
    alignItems: 'center',
    
    borderRadius: 15,
    paddingHorizontal: 11,
    paddingVertical: 5,
    minWidth: 58,
    justifyContent: 'center',
    marginLeft: 8,
  },
  rewardItemPointsText: {
    color: '#1EAE78',
    fontWeight: 'bold',
    fontSize: 13.4,
    marginLeft: 2,
  },
  pointIconSmall: {
    width: 25, // Adjusted size to match the original MaterialCommunityIcons icon
    height: 25,
    marginRight: 2,
    resizeMode: 'contain',
  },
});