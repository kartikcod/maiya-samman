import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons, MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

const index = () => {
  return (
    <SafeAreaView style={styles.safe}>
       <StatusBar
    style="light" 
    backgroundColor="#E91E63" 
    translucent={false} 
  />
      <ScrollView showsVerticalScrollIndicator={false}>


        {/* 💰 Amount Card */}
        <View style={styles.amountCard}>
          <Text style={styles.amountTitle}>अगली किस्त</Text>
          <Text style={styles.amount}>₹ 1,000</Text>
          <Text style={styles.date}>जमा होने की तिथि: 10 मार्च 2026</Text>
        </View>

        {/* ✅ Eligibility Banner */}
        <View style={styles.eligibility}>
          <Ionicons name="checkmark-circle" size={22} color="#16A34A" />
          <Text style={styles.eligibilityText}>
            आप योजना के लिए पात्र हैं
          </Text>
        </View>

        {/* ⚡ Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>त्वरित सेवाएं</Text>

          <View style={styles.row}>
            <ActionButton
              icon={<MaterialCommunityIcons name="file-document-edit-outline" size={26} color="#E91E63" />}
              label="आवेदन करें"
            />
            <ActionButton
              icon={<MaterialIcons name="receipt-long" size={26} color="#6A1B9A" />}
              label="आवेदन स्थिति"
            />
          </View>

          <View style={styles.row}>
            <ActionButton
              icon={<MaterialIcons name="history" size={26} color="#0EA5E9" />}
              label="भुगतान इतिहास"
            />
            <ActionButton
              icon={<Ionicons name="call-outline" size={26} color="#F97316" />}
              label="हेल्प सेंटर"
            />
          </View>
        </View>

        {/* 📢 Updates */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>नवीनतम अपडेट</Text>
          <Text style={styles.infoText}>
            • फरवरी माह की किस्त जारी कर दी गई है।
          </Text>
        </View>

        {/* 📋 About Scheme */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>योजना की जानकारी</Text>
          <Text style={styles.infoText}>
            यह योजना माताओं के सम्मान और आर्थिक सहायता हेतु चलाई गई है।
            पात्र लाभार्थियों को प्रतिमाह आर्थिक सहयोग दिया जाता है।
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ☎ Floating Help Button */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="call" size={26} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const ActionButton = ({ icon, label }: any) => (
  <TouchableOpacity style={styles.actionBtn}>
    {icon}
    <Text style={styles.actionText}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    backgroundColor: "#E91E63",
    padding: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  greeting: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  schemeTitle: {
    color: "#ffe4f0",
    marginTop: 4,
    fontSize: 13,
  },
  amountCard: {
    backgroundColor: "#fff",
    marginTop: -30,
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 18,
    elevation: 5,
  },
  amountTitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  amount: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#E91E63",
    marginVertical: 5,
  },
  date: {
    fontSize: 13,
    color: "#6B7280",
  },
  eligibility: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ECFDF5",
    margin: 16,
    padding: 12,
    borderRadius: 12,
  },
  eligibilityText: {
    marginLeft: 8,
    color: "#065F46",
    fontSize: 14,
    fontWeight: "600",
  },
  section: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  actionBtn: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
    elevation: 3,
  },
  actionText: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: "600",
  },
  infoCard: {
    backgroundColor: "#fff",
    margin: 16,
    padding: 16,
    borderRadius: 16,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 6,
  },
  infoText: {
    fontSize: 13,
    color: "#6B7280",
  },
  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "#6A1B9A",
    padding: 18,
    borderRadius: 50,
    elevation: 6,
  },
});

export default index;