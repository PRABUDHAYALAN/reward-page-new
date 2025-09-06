import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const giftIconColor = '#21b87b';

export default function RedeemedSuccessScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Top green section with curve and checkmark */}
      <View style={styles.topSection}>
        <View style={styles.checkOuterCircle}>
          <View style={styles.checkInnerCircle}>
            {/* Only green tick without circle */}
            <Ionicons name="checkmark" size={60} color={giftIconColor} />
          </View>
        </View>
        <Text style={styles.successText}>Redeemed Successfully!</Text>
        <TouchableOpacity style={styles.detailsButton}>
          <Text style={styles.detailsButtonText}>View Details</Text>
        </TouchableOpacity>
      </View>

      {/* Lower white section with Reward */}
      <View style={styles.whiteCard}>
        <TouchableOpacity style={styles.rewardRow}>
          <View style={styles.rewardLeft}>
            {/* Gift icon */}
            <MaterialCommunityIcons name="gift" size={20} color={giftIconColor} style={{ marginRight: 8 }} />
            <Text style={styles.rewardText}>Reward Earned</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={giftIconColor} style={styles.chevron} />
        </TouchableOpacity>
      </View>

      {/* Done button with navigation */}
      <TouchableOpacity
        style={styles.doneButton}
        onPress={() => router.push('/(tabs)/RewardDetailScreens')}
      >
        <Text style={styles.doneButtonText}>Done</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  topSection: {
    backgroundColor: '#21b87b',
    alignItems: 'center',
    paddingTop: 38,
    paddingBottom: 60,
    borderBottomLeftRadius: 160,
    borderBottomRightRadius: 160,
  },
  checkOuterCircle: {
    marginTop: 12,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#c6f5e1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 2.5,
    borderColor: '#88e8be',
    shadowColor: '#21b87b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  checkInnerCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
    marginTop: 10,
    marginBottom: 17,
  },
  detailsButton: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 5,
    alignItems: 'center',
    marginBottom: 6,
    marginTop: 0,
    elevation: 2,
  },
  detailsButtonText: {
    color: '#21b87b',
    fontWeight: 'bold',
    fontSize: 15.5,
  },
  whiteCard: {
    borderRadius: 15,
    padding: 11,
    marginTop: 38,
    alignSelf: 'center',
    width: '88%',
  },
  rewardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#21b87b',
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: 8,
    paddingHorizontal: 12,
    justifyContent: 'space-between',
    marginBottom: 2,
    backgroundColor: '#E8FAF5',
  },
  rewardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rewardText: {
    color: '#21b87b',
    fontWeight: '500',
    fontSize: 15,
    flexShrink: 1,
  },
  chevron: {
    color: '#21b87b',
    fontSize: 20,
    marginLeft: 6,
    alignSelf: 'center',
  },
  doneButton: {
    marginTop: 'auto',
    backgroundColor: '#21b87b',
    borderRadius: 11,
    marginHorizontal: 18,
    paddingVertical: 11,
    alignItems: 'center',
    position: 'absolute',
    bottom: 28,
    width: '90%',
    alignSelf: 'center',
  },
  doneButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
  },
});
