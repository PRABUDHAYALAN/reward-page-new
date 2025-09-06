import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity,
  ScrollView, Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

const CollapsibleSection = ({ title, content }: { title: string; content: string[] }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  return (
    <View style={styles.sectionCard}>
      <TouchableOpacity style={styles.sectionHeader} onPress={() => setIsExpanded((e) => !e)}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Ionicons name={isExpanded ? 'chevron-up' : 'chevron-down'} size={21} color="#888" />
      </TouchableOpacity>
      {isExpanded && (
        <View style={styles.sectionContent}>
          {content.map((item, idx) => (
            <Text key={idx} style={styles.listItem}>{`${idx + 1}. ${item}`}</Text>
          ))}
        </View>
      )}
    </View>
  );
};

export default function RewardDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Fallback data if param is missing
  const title = params.title || 'Get 1 Lipstick + Face & Eye Kit worth Rs. 834 at Rs.1 on MyGlamm';
  const points = params.points || '2,000';
  const validity = params.validity || '22 Nov 2024';
  const howToSteps = params.howTo ? String(params.howTo).split('|') : [
    "Choose the shade and add the product to your cart.",
    "Apply Promo Code.",
    "Avail the discount and proceed to pay."
  ];
  const termsList = params.terms ? String(params.terms).split('|') : [
    "This offer is only applicable on the redirected link.",
    "Shipping charges of Rs. 199 applicable. To avoid shipping charges, cart value should be Rs. 199.",
    "Applicable on shades available on website.",
    "The customer needs to choose the shade and add products to the cart on the website.",
    "Valid for one time use only."
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1EAE78" />
      {/* Header: left-aligned arrow & text */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.arrowButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Rewards</Text>
      </View>

      {/* Main content */}
      <ScrollView style={styles.scrollViewContent}>
        <View style={styles.rewardHeader}>
          <Image
            source={require('../../assets/nykaa-icon.png')}
            style={styles.rewardLogo}
            resizeMode="contain"
          />
          <Text style={styles.rewardTitle}>{title}</Text>
          <Text style={styles.rewardValidity}>Valid till {validity}</Text>
        </View>

        {/* Things to Note */}
        <Text style={styles.thingsToNoteTitle}>Things to Note</Text>
        <View style={styles.collapsibleContainer}>
          <CollapsibleSection title="How to Avail" content={howToSteps} />
          <CollapsibleSection title="Terms & Conditions" content={termsList} />
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
     <View style={styles.bottomBar}>
  <View style={styles.pointsContainer}>
    <Ionicons name="location-outline" size={20} color="#FFD700" style={styles.pointIcon} />
    <Text style={styles.pointsText}>{points}</Text>
  </View>
  <TouchableOpacity
    style={styles.redeemButton}
    onPress={() => router.push('/(tabs)/RechargeSuccess')}
  >
    <Text style={styles.redeemButtonText}>Redeem Now</Text>
  </TouchableOpacity>
</View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1EAE78',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  arrowButton: {
    marginRight: 10,
    padding: 2,
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 0,
  },
  scrollViewContent: {
    padding: 16,
    paddingBottom: 80,
  },
  rewardHeader: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 7,
  },
  rewardLogo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
  },
  rewardTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
    color: '#333',
    lineHeight: 22,
  },
  rewardValidity: {
    fontSize: 14,
    color: '#888',
    marginBottom: 2,
  },
  thingsToNoteTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 10,
    marginLeft: 3,
  },
  collapsibleContainer: {
    gap: 12,
  },
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 7,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  sectionContent: {
    marginTop: 10,
  },
  listItem: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    marginBottom: 4,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0, right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 7,
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
   
    borderRadius: 22,
    paddingVertical: 5,
    paddingHorizontal: 14,
  },
  pointIcon: {
    marginRight: 5,
  },
  pointsText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#000',
  },
  redeemButton: {
    backgroundColor: '#1EAE78',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    minWidth: 110,
    alignItems: 'center',
  },
  redeemButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.3,
  },
});
