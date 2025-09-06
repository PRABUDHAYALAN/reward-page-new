import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Animated,
  Easing,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

const bgImage = require("../../assets/spin-bg.png");
const wheelImage = require("../../assets/spin-circle.png");
const pinImage = require("../../assets/spin-dot.png");
const standImage = require("../../assets/spin-stand.png");

const popupFrame = require("../../assets/popup-frame.png");
const myGlammLogo = require("../../assets/myglamm-icon.png"); // Use the correct path to your MyGLAMM logo

const brandLogos = [
  require("../../assets/nykaa-icon.png"),
  require("../../assets/mamaearth-icon.png"),
  myGlammLogo,
];

const rewards = [
  {
    brand: "MyGLAMM",
    logo: myGlammLogo, // Use the correct logo here!
    title: "Get 1 Lipstick + Face & Eye Kit worth Rs. 834 at Rs.1 on MyGlamm",
    button: "Redeem Now",
    details: "View Details",
  },
  {
    brand: "mamaearth",
    logo: brandLogos[1],
    title: "Enjoy 20% off at mamaearth!",
    subtitle: "Minimum purchase value is ₹1499",
    button: "Redeem Now",
    details: "View Details",
  },
];


// The spinning icons (change or use brand icons if you want)
const icons = [
  { uri: "data:image/jpeg;base64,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" },
  { uri: "https://internationalfintech.com/company/zepto/zepto-square/" },
  { uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Zomato_logo.png/960px-Zomato_logo.png?20210726145438" },
  { uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVNm15GGXFZkx1-TId2FlycPiUb4FsleVfdQ&s" },
  { uri: "https://i.pinimg.com/736x/d7/08/7e/d7087e7c5909da949c3ad78b12fd4f98.jpg" },
  { uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrCByLif4JdEbwhcEL5dp3lFh0avjaFR7-vQ&s" },
  { uri: "https://static.vecteezy.com/system/resources/previews/035/621/372/non_2x/cashback-icon-3d-render-illustration-element-png.png" },
  { uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVRZdsXEgCISC4oYGucot3okY2vVZyh8Ig4w&s" },
];

export default function SpinWheelScreen() {
   const router = useRouter(); 
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const [spinning, setSpinning] = useState(false);

  // -- REWARD POPUP STATE --
  const [showReward, setShowReward] = useState(false);
  const [reward, setReward] = useState(null);

  const wheelSize = width * 0.8;
  const iconSize = wheelSize * 0.13;
  const angleStep = (2 * Math.PI) / icons.length;
  const iconRadius = wheelSize / 4;

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    const selectedIndex = Math.floor(Math.random() * rewards.length);
    const segmentAngle = 360 / icons.length;
    const targetRotation = 360 * 5 + selectedIndex * segmentAngle + segmentAngle / 2;

    Animated.timing(rotateAnim, {
      toValue: targetRotation,
      duration: 5200,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      setSpinning(false);
      rotateAnim.setValue(targetRotation % 360);
      setReward(rewards[selectedIndex]);
      setShowReward(true);
    });
  };

  // Icon rotation
  const rotation = rotateAnim.interpolate({
    inputRange: [0, 360],
    outputRange: ["0deg", "360deg"],
  });

  return (
      <SafeAreaView style={styles.safeArea}>
      <ImageBackground source={bgImage} style={styles.background} resizeMode="cover">
        
        {/* ✅ Back button now works */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.heading}>Spin the Wheel!</Text>

        <View style={styles.wheelContainer}>
          {/* Static wheel */}
          <Image
            source={wheelImage}
            style={[styles.wheel, { width: wheelSize, height: wheelSize }]}
            resizeMode="contain"
          />
          {/* Icons spinning */}
          <Animated.View style={[styles.aroundCircle, { width: wheelSize, height: wheelSize, transform: [{ rotate: rotation }] }]}>
            {icons.map((icon, idx) => {
              const angle = -Math.PI / 2 + idx * angleStep;
              const x = wheelSize / 2 + iconRadius * Math.cos(angle) - iconSize / 2;
              const y = wheelSize / 2 + iconRadius * Math.sin(angle) - iconSize / 2;
              return (
                <Image key={idx} source={icon} style={[styles.icon, { left: x, top: y, width: iconSize, height: iconSize, transform: [{ rotate: "-2deg" }] }]} />
              );
            })}
          </Animated.View>

          {/* Pin in the center */}
          <Image source={pinImage} style={[styles.pin, { width: iconSize, height: iconSize, top: wheelSize / 2 - iconSize / 2, left: wheelSize / 2 - iconSize / 2 }]} resizeMode="contain" />
        </View>

        {/* Stand and Spin Button */}
        <View style={styles.standContainer}>
          <Image source={standImage} style={[styles.stand, { width: width * 0.7, height: width * 0.35 }]} resizeMode="contain" />
          <TouchableOpacity style={[styles.spinButton, { width: 140 }]} onPress={spinWheel} disabled={spinning}>
            <Text style={styles.spinButtonText}>{spinning ? "Spinning..." : "Tap to spin"}</Text>
          </TouchableOpacity>
        </View>

        {/* ==== POPUP Overlay ==== */}
        {showReward && reward && (
          <View style={styles.popupBackdrop}>
            <View style={styles.popupCenter}>
              <Image source={popupFrame} style={styles.popupFrame} resizeMode="stretch" />
              <View style={styles.popupContent}>
                <TouchableOpacity style={styles.popupClose} onPress={() => setShowReward(false)}>
                  <Ionicons name="close-circle" size={28} color="#1EAE78" />
                </TouchableOpacity>
                <Image source={reward.logo} style={styles.popupBrandLogo} resizeMode="contain" />
                <Text style={styles.popupTitle}>{reward.title}</Text>
                {reward.subtitle && <Text style={styles.popupSubtitle}>{reward.subtitle}</Text>}
                <TouchableOpacity style={styles.popupRedeem}>
                  <Text style={styles.popupRedeemText}>{reward.button}</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                  <Text style={styles.popupDetail}>{reward.details}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </ImageBackground>
    </SafeAreaView>
  );
}

// Styles
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#17B88F" },
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  backBtn: {
    position: "absolute",
    top: 16,
    left: 11,
    
    padding: 4,
    borderRadius: 18,
    zIndex: 10,
  },
  heading: {
    color: "white",
    fontSize: 27,
    fontWeight: "bold",
    marginTop: 35,
    marginBottom: 10,
    letterSpacing: 0.5,
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 6,
  },
  wheelContainer: {
    width: width * 0.8,
    height: width * 0.8,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  wheel: {
    position: "absolute",
    top: 0,
    left: 0,
  },
  aroundCircle: {
    position: "absolute",
    top: 0,
    left: 0,
  },
  icon: {
    position: "absolute",
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  pin: {
    position: "absolute",
    zIndex: 20,
  },
  standContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: -40,
    marginHorizontal: 20,
  },
  stand: {
    marginBottom: 20,
  },
  spinButton: {
    backgroundColor: "#902FFF",
    paddingVertical: 11,
    borderRadius: 35,
    elevation: 4,
    alignItems: "center",
    marginTop: -100,
  },
  spinButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    paddingHorizontal: 20,
  },
  // === Reward Popup styles ===
  popupBackdrop: {
    position: "absolute",
    left: 0, top: 0, right: 0, bottom: 10,
    backgroundColor: "rgba(13, 167, 47, 0.34)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 50,
  },
  popupCenter: {
    width: width * 0.8,
    alignItems: "center",
    justifyContent: "center",
  },
  popupFrame: {
    position: "absolute",
    width: width * 0.8,
    height: width * 0.82,
    resizeMode: "stretch",
    zIndex: 1,
  },
  popupContent: {
    width: width * 0.75,
    minHeight: width * 0.55,
    paddingTop: 45,
    alignItems: "center",
    zIndex: 2,
  },
  popupClose: {
    position: "absolute",
    top: 4,
    right: 11,
    zIndex: 5,
    
  },
  popupBrandLogo: {
    width: 56,
    height: 55,
    marginBottom: 8,
    marginTop: -15,
    resizeMode: "contain",
    borderRadius:40,
    backgroundColor:"#161515ff",
  },
  popupTitle: {
    fontWeight: "bold",
    color: "#3b3a3aff",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 6,
  },
  popupSubtitle: {
    color: "#888",
    fontSize: 13,
    textAlign: "center",
    marginBottom: 8,
  },
  popupRedeem: {
    backgroundColor: "#1EAE78",
    paddingHorizontal: 35,
    paddingVertical: 7,
    borderRadius: 14,
    marginTop: 8,
  },
  popupRedeemText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  popupDetail: {
    marginTop: 12,
    color: "#1EAE78",
    fontWeight: "bold",
    fontSize: 12,
    textAlign: "center",
    
  },
});
