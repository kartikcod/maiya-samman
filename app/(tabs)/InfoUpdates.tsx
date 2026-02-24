import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

// Android के लिए एनीमेशन सक्षम करना
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQItem = ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  return (
    <TouchableOpacity
      style={styles.faqCard}
      onPress={toggleExpand}
      activeOpacity={0.7}
    >
      <View style={styles.faqHeader}>
        <Text style={styles.faqQuestion}>{question}</Text>
        <Ionicons
          name={expanded ? "chevron-up" : "chevron-down"}
          size={20}
          color="#ff4b8b"
        />
      </View>
      {expanded && <Text style={styles.faqAnswer}>{answer}</Text>}
    </TouchableOpacity>
  );
};

const InfoUpdates = () => {
  const newsUpdates = [
    {
      id: "1",
      date: "25 Feb 2026",
      title: "अगली किस्त की तारीख घोषित",
      detail: "अगली किस्त 5 मार्च को सीधे बैंक खाते में भेजी जाएगी।",
    },
    {
      id: "2",
      date: "20 Feb 2026",
      title: "केवाईसी (KYC) अनिवार्य",
      detail: "सभी लाभार्थी 28 फरवरी तक अपना ई-केवाईसी पूरा कर लें।",
    },
  ];

  const faqs = [
    {
      q: "योजना के लिए कौन पात्र है?",
      a: "18 से 60 वर्ष की आयु की महिलाएं जिनकी पारिवारिक आय निर्धारित सीमा से कम है।",
    },
    {
      q: "आवेदन के लिए कौन से दस्तावेज चाहिए?",
      a: "आधार कार्ड, राशन कार्ड, बैंक पासबुक और निवास प्रमाण पत्र।",
    },
    {
      q: "पैसा कब तक आएगा?",
      a: "सत्यापन के बाद हर महीने की 10 तारीख तक राशि जमा कर दी जाती है।",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* News Section */}
        <View style={styles.headerRow}>
          <MaterialCommunityIcons
            name="newspaper-variant-outline"
            size={24}
            color="#ff4b8b"
          />
          <Text style={styles.sectionTitle}>ताज़ा समाचार और अपडेट</Text>
        </View>

        {newsUpdates.map((item) => (
          <View key={item.id} style={styles.newsCard}>
            <View style={styles.newsBadge}>
              <Text style={styles.newsBadgeText}>New</Text>
            </View>
            <Text style={styles.newsDate}>{item.date}</Text>
            <Text style={styles.newsTitle}>{item.title}</Text>
            <Text style={styles.newsDetail}>{item.detail}</Text>
          </View>
        ))}

        <View style={styles.divider} />

        {/* FAQ Section */}
        <View style={styles.headerRow}>
          <Ionicons name="help-circle-outline" size={26} color="#ff4b8b" />
          <Text style={styles.sectionTitle}>
            अक्सर पूछे जाने वाले प्रश्न (FAQ)
          </Text>
        </View>

        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.q} answer={faq.a} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fdf2f8" },
  scrollContent: { padding: 16 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 8,
    color: "#1f2937",
  },

  // News Styles
  newsCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  newsBadge: {
    backgroundColor: "#ff4b8b",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 8,
  },
  newsBadgeText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
  newsDate: { fontSize: 12, color: "#6b7280", marginBottom: 4 },
  newsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#374151",
    marginBottom: 4,
  },
  newsDetail: { fontSize: 14, color: "#4b5563", lineHeight: 20 },

  divider: { height: 1, backgroundColor: "#e5e7eb", marginVertical: 20 },

  // FAQ Styles
  faqCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#ff4b8b",
  },
  faqHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  faqQuestion: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1f2937",
    flex: 1,
    paddingRight: 8,
  },
  faqAnswer: {
    marginTop: 12,
    fontSize: 14,
    color: "#4b5563",
    lineHeight: 22,
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
    paddingTop: 8,
  },
});

export default InfoUpdates;
