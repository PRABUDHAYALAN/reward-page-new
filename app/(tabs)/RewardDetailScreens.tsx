import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // For Expo Router back navigation

const bannerImage = require('../../assets/myglamm-banner.png'); // PNG from assets
const logoImage = require('../../assets/nykaa-icon.png');      // PNG from assets

const howToAvail = [
  "Choose the shade and add the product to your cart.",
  "Apply Promo Code.",
  "Avail the discount and proceed to pay."
];
const termsList = [
  "This offer is only applicable on the redirected link.",
  "Shipping charges of Rs. 198 applicable. To avoid shipping charges, cart value should be Rs. 199.",
  "Applicable on shades available on website.",
  "The customer needs to choose the shade and add products to the cart on the MyGlamm app then apply promo code to avail the discount and proceed to pay.",
  "Valid for one time use only."
];

const Collapsible = ({ title, data, expandedByDefault }) => {
  const [expanded, setExpanded] = useState(expandedByDefault ?? true);
  return (
    <View style={styles.collapsibleBox}>
      <TouchableOpacity
        style={styles.collapseHeader}
        onPress={() => setExpanded(e => !e)}>
        <Text style={styles.collapseTitle}>{title}</Text>
        <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color="#888" />
      </TouchableOpacity>
      {expanded && (
        <View style={styles.collapseContent}>
          {data.map((item, idx) => (
            <Text key={idx} style={styles.collapseItem}>{`${idx + 1}. ${item}`}</Text>
          ))}
        </View>
      )}
    </View>
  );
};

export default function RewardDetailScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1EAE78" />
      {/* HEADER with back arrow */}
      <View style={styles.headerWrapper}>
        <TouchableOpacity style={styles.arrowBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Banner */}
        <Image source={bannerImage} style={styles.bannerImage} resizeMode="cover" />
        {/* Floating Card */}
        <View style={styles.rewardCard}>
          <Image source={logoImage} style={styles.rewardLogo} />
          <Text style={styles.rewardTitle}>Get 1 Lipstick + Face & Eye Kit{'\n'}worth Rs. 834 at Rs.1 on MyGlamm</Text>
          <Text style={styles.rewardValidity}>Valid till 22 Nov 2024</Text>
          {/* Promo Code box */}
          <View style={styles.promoBox}>
            <Text style={styles.promoText}>PARMGSTE4</Text>
            <TouchableOpacity>
              <Ionicons name="copy-outline" size={21} color="#23ce8e" />
            </TouchableOpacity>
          </View>
        </View>
        {/* Things to Note */}
        <Text style={styles.thingsToNoteTitle}>Things to Note</Text>
        <Collapsible title="How to Avail" data={howToAvail} expandedByDefault={true} />
        <Collapsible title="Terms & Conditions" data={termsList} expandedByDefault={true} />
      </ScrollView>
      {/* Sticky bottom button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.websiteButton}>
          <Text style={styles.websiteButtonText}>Go to website</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { paddingBottom: 110 },
  headerWrapper: {
    position: 'absolute',
    zIndex: 2,
    top: 0,
    left: 0,
    width: '100%',
    paddingTop: 12,
    paddingLeft: 10,
    height: 60,
    justifyContent: 'center',
  },
  arrowBtn: {
    borderRadius: 16,
    padding: 6,
    alignSelf: 'flex-start',
    marginTop: 10,
    marginLeft: 2,
  },
  bannerImage: {
    width: '100%',
    height: 130,
    marginBottom: -26,
  },
  rewardCard: {
    backgroundColor: '#fff',
    borderRadius: 13,
    marginHorizontal: 2,
    marginTop: 22,
    alignItems: 'center',
    padding: 21,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 7,
  },
  rewardLogo: {
    width: 47,
    height: 47,
    borderRadius: 24,
    backgroundColor: '#f5f5f5',
    marginBottom: 14,
    resizeMode: 'contain',
  },
  rewardTitle: {
    fontWeight: '700',
    fontSize: 15.8,
    color: '#232323',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 7,
  },
  rewardValidity: {
    fontSize: 12.7,
    color: '#6fb28e',
    marginBottom: 12,
  },
  promoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.2,
    borderColor: '#23ce8e',
    borderRadius: 6,
    backgroundColor: '#f5fffa',
    paddingVertical: 7,
    paddingHorizontal: 19,
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    marginTop: 3,
    marginBottom: 6,
  },
  promoText: {
    color: '#23ce8e',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
    marginRight: 12,
  },
  thingsToNoteTitle: {
    fontSize: 15.8,
    fontWeight: 'bold',
    color: '#555',
    marginTop: 20,
    marginBottom: 10,
    marginLeft: 19,
  },
  collapsibleBox: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginHorizontal: 13,
    marginBottom: 14,
    paddingHorizontal: 13,
    paddingVertical: 10,
    elevation: 1.5,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 7,
  },
  collapseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 2,
  },
  collapseTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333'
  },
  collapseContent: {
    marginTop: 8,
  },
  collapseItem: {
    fontSize: 13.1,
    color: '#666',
    lineHeight: 21,
    marginBottom: 2,
  },
  bottomBar: {
    position: 'absolute',
    left: 0, right: 0, bottom: 0,
    backgroundColor: 'transparent',
    padding: 14,
    alignItems: 'center',
  },
  websiteButton: {
    backgroundColor: '#23ce8e',
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    paddingVertical: 12,
    shadowColor: '#23ce8e',
    elevation: 2,
  },
  websiteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16.2,
  },
});
