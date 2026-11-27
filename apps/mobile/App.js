import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { DEMO_AQI } from "./src/data/aqi";
import { getDailyPlan, INDOOR_TIPS } from "./src/data/recommendations";
import { calculateImpact, DEFAULT_CAR_CO2_KG_PER_KM } from "./src/features/impact";
import { hasCloudAssistant, requestAdvice } from "./src/services/advice";

const NAV_ITEMS = [
  { id: "home", label: "Today" },
  { id: "indoor", label: "Indoor air" },
  { id: "routines", label: "Routines" },
  { id: "impact", label: "Impact" },
  { id: "assistant", label: "Ask AI" },
];

function AppHeader() {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.brand}>BreatheWise</Text>
        <Text style={styles.location}>Delhi, India</Text>
      </View>
      <View style={styles.demoBadge}>
        <Text style={styles.demoBadgeText}>DEMO MODE · NOT LIVE</Text>
      </View>
    </View>
  );
}

function SectionTitle({ eyebrow, title, description }) {
  return (
    <View style={styles.sectionTitle}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.h1}>{title}</Text>
      {description ? <Text style={styles.lead}>{description}</Text> : null}
    </View>
  );
}

function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

function Tag({ children, tone }) {
  return (
    <View style={[styles.tag, tone === "green" ? styles.tagGreen : null]}>
      <Text style={[styles.tagText, tone === "green" ? styles.tagGreenText : null]}>{children}</Text>
    </View>
  );
}

function ActionButton({ label, onPress, secondary, disabled }) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionButton,
        secondary ? styles.actionButtonSecondary : null,
        pressed && !disabled ? styles.actionButtonPressed : null,
        disabled ? styles.actionButtonDisabled : null,
      ]}
    >
      <Text style={[styles.actionButtonText, secondary ? styles.actionButtonSecondaryText : null]}>
        {label}
      </Text>
    </Pressable>
  );
}

function DemoAqiCard() {
  const tone = DEMO_AQI.value >= 301 ? styles.aqiVeryPoor : styles.aqiPoor;
  return (
    <Card style={[styles.aqiCard, tone]}>
      <View style={styles.aqiTopline}>
        <Text style={styles.aqiEyebrow}>ILLUSTRATIVE SAMPLE · INDIA AQI SCALE</Text>
        <Tag>Not live</Tag>
      </View>
      <View style={styles.aqiReadingRow}>
        <View>
          <Text style={styles.aqiNumber}>{DEMO_AQI.value}</Text>
          <Text style={styles.aqiLabel}>AQI sample</Text>
        </View>
        <View style={styles.aqiDivider} />
        <View style={styles.aqiCategoryBlock}>
          <Text style={styles.aqiCategory}>{DEMO_AQI.category}</Text>
          <Text style={styles.aqiExplanation}>Example only. No live sensor or feed is connected.</Text>
        </View>
      </View>
      <Text style={styles.aqiFootnote}>
        Sample value {DEMO_AQI.value} is shown to demonstrate the interface, not describe Delhi air today.
      </Text>
    </Card>
  );
}

function HomeScreen({ navigate }) {
  const plan = getDailyPlan(DEMO_AQI.value);
  return (
    <>
      <SectionTitle
        eyebrow="YOUR AIR-AWARE DAY"
        title="Small choices, made easier."
        description="A family and community guide for Delhi’s winter air. Start with one practical step today."
      />
      <DemoAqiCard />
      <Card style={styles.highlightCard}>
        <View style={styles.cardHeadingRow}>
          <Text style={styles.cardEyebrow}>TODAY’S SAMPLE PLAN</Text>
          <Tag tone="green">Local guidance</Tag>
        </View>
        <Text style={styles.cardTitle}>{plan.title}</Text>
        <Text style={styles.body}>{plan.detail}</Text>
        <Text style={styles.whyText}>Why this helps: {plan.why}</Text>
      </Card>
      <Text style={styles.subheading}>Choose what you want to improve</Text>
      <View style={styles.quickGrid}>
        <Pressable style={styles.quickCard} onPress={() => navigate("indoor")} accessibilityRole="button">
          <Text style={styles.quickKicker}>AT HOME</Text>
          <Text style={styles.quickTitle}>Indoor air</Text>
          <Text style={styles.quickBody}>Reduce smoke and dust, then filter where practical.</Text>
        </Pressable>
        <Pressable style={styles.quickCard} onPress={() => navigate("routines")} accessibilityRole="button">
          <Text style={styles.quickKicker}>ON THE MOVE</Text>
          <Text style={styles.quickTitle}>Daily routines</Text>
          <Text style={styles.quickBody}>Combine trips and choose shared transport when it works.</Text>
        </Pressable>
        <Pressable style={styles.quickCard} onPress={() => navigate("impact")} accessibilityRole="button">
          <Text style={styles.quickKicker}>SEE THE MATH</Text>
          <Text style={styles.quickTitle}>Impact estimate</Text>
          <Text style={styles.quickBody}>See the assumption behind an avoided car trip.</Text>
        </Pressable>
      </View>
      <ActionButton label="Ask the assistant" onPress={() => navigate("assistant")} />
    </>
  );
}

function IndoorScreen() {
  return (
    <>
      <SectionTitle
        eyebrow="AT HOME"
        title="Make the air indoors easier to manage."
        description="Begin with sources and ventilation. Filtration can help as a supplement; no single device removes every pollutant."
      />
      <Card style={styles.noteCard}>
        <Text style={styles.noteTitle}>A simple order of operations</Text>
        <Text style={styles.body}>Reduce indoor pollution sources → ventilate when outdoor air is cleaner and it is safe → filter particles if you have a suitable unit.</Text>
      </Card>
      {INDOOR_TIPS.map((tip) => (
        <Card key={tip.title}>
          <Text style={styles.cardEyebrow}>{tip.label}</Text>
          <Text style={styles.cardTitle}>{tip.title}</Text>
          <Text style={styles.body}>{tip.detail}</Text>
          <Text style={styles.whyText}>Why: {tip.why}</Text>
        </Card>
      ))}
      <Text style={styles.sourceNote}>Guidance references are listed in the project README.</Text>
    </>
  );
}

function RoutinesScreen({ navigate }) {
  return (
    <>
      <SectionTitle
        eyebrow="LOWER-EMISSION ROUTINES"
        title="Plan a lower-emission day."
        description="Use a practical option that fits the route, weather, time, accessibility, and family needs."
      />
      <Card style={styles.routineCard}>
        <Tag tone="green">TRAVEL</Tag>
        <Text style={styles.cardTitle}>Replace one solo-car trip where practical</Text>
        <Text style={styles.body}>Try metro or bus, share a ride, or combine errands into one outing. The best option depends on the route and safe access.</Text>
        <Text style={styles.whyText}>Direct impact: fewer solo-car kilometres can reduce tailpipe CO₂. The estimate uses a clearly shown placeholder factor.</Text>
      </Card>
      <Card>
        <Tag>EXPOSURE</Tag>
        <Text style={styles.cardTitle}>Move strenuous outdoor activity indoors on poor-air days</Text>
        <Text style={styles.body}>For the sample reading shown here, choose an indoor activity and reduce unnecessary outdoor time. Check an official current source before making a real-world decision.</Text>
        <Text style={styles.whyText}>This is general information, not a medical assessment or a live alert.</Text>
      </Card>
      <Card>
        <Tag>COMMUNITY</Tag>
        <Text style={styles.cardTitle}>Coordinate shared errands</Text>
        <Text style={styles.body}>A family, apartment group, or neighbourhood can combine deliveries and errands so fewer separate car trips are needed.</Text>
      </Card>
      <ActionButton label="Estimate a car trip" onPress={() => navigate("impact")} secondary />
    </>
  );
}

function ImpactScreen({ carKm, setCarKm }) {
  const result = calculateImpact(carKm);
  return (
    <>
      <SectionTitle
        eyebrow="TRANSPARENT IMPACT"
        title="See what the estimate counts."
        description="Change the distance of a solo-car trip you could avoid or share. The number updates from a visible assumption."
      />
      <Card style={styles.impactHero}>
        <Text style={styles.cardEyebrow}>ILLUSTRATIVE TAILPIPE CO₂ ESTIMATE</Text>
        <Text style={styles.impactNumber}>{result.kgCO2.toFixed(2)} kg</Text>
        <Text style={styles.impactCaption}>estimated tailpipe CO₂ avoided</Text>
      </Card>
      <Card>
        <Text style={styles.cardTitle}>Avoided solo-car distance</Text>
        <View style={styles.inputRow}>
          <TextInput
            accessibilityLabel="Avoided solo-car distance in kilometres"
            keyboardType="decimal-pad"
            value={String(carKm)}
            onChangeText={setCarKm}
            style={styles.numberInput}
            placeholder="5"
            placeholderTextColor={COLORS.muted}
          />
          <Text style={styles.unitText}>kilometres</Text>
        </View>
        <Text style={styles.body}>Formula: {result.km.toFixed(1)} km × {DEFAULT_CAR_CO2_KG_PER_KM.toFixed(2)} kg CO₂/km = {result.kgCO2.toFixed(2)} kg CO₂.</Text>
        <View style={styles.assumptionBox}>
          <Text style={styles.assumptionTitle}>Assumption to replace for a real deployment</Text>
          <Text style={styles.assumptionText}>
            {DEFAULT_CAR_CO2_KG_PER_KM.toFixed(2)} kg CO₂ per vehicle-kilometre is an illustrative placeholder, not a verified Delhi fleet factor. Edit it in src/features/impact.js after selecting a documented local source.
          </Text>
        </View>
        <Text style={styles.whyText}>This estimate does not subtract emissions from a bus, metro, or shared ride. It excludes occupancy, fuel production, congestion, and uncertainty. It is not a carbon credit or a measurement.</Text>
      </Card>
    </>
  );
}

function AssistantScreen({ question, setQuestion, answer, answerMode, answerDetail, loading, onAsk }) {
  return (
    <>
      <SectionTitle
        eyebrow="BREATHEWISE ASSISTANT"
        title="Ask for a practical next step."
        description="Local rule-based guidance works without a connection. Configure the optional cloud service to enable a generative AI response."
      />
      <Card>
        <Text style={styles.cardTitle}>What would help today?</Text>
        <Text style={styles.body}>Try a question about cooking smoke, a school commute, ventilation, or combining errands.</Text>
        <TextInput
          accessibilityLabel="Question for the BreatheWise assistant"
          multiline
          maxLength={600}
          value={question}
          onChangeText={setQuestion}
          placeholder="Example: How can we reduce cooking smoke in a small flat?"
          placeholderTextColor={COLORS.muted}
          style={styles.questionInput}
        />
        <Text style={styles.characterCount}>{question.length}/600 characters</Text>
        <ActionButton
          label={loading ? "Thinking…" : hasCloudAssistant ? "Ask BreatheWise AI" : "Get local guidance"}
          onPress={onAsk}
          disabled={loading || !question.trim()}
        />
        {loading ? <ActivityIndicator color={COLORS.green} style={styles.loader} /> : null}
      </Card>
      {answer ? (
        <Card style={styles.answerCard}>
          <View style={styles.cardHeadingRow}>
            <Text style={styles.cardEyebrow}>RESPONSE</Text>
            <Tag tone={answerMode === "cloud" ? "green" : undefined}>
              {answerMode === "cloud" ? "Generative AI" : "Local rules"}
            </Tag>
          </View>
          <Text style={styles.body}>{answer}</Text>
          <Text style={styles.sourceNote}>{answerDetail}</Text>
        </Card>
      ) : null}
      <Card style={styles.noteCard}>
        <Text style={styles.noteTitle}>What is shared with the cloud?</Text>
        <Text style={styles.body}>
          When a server URL is configured, only the question you submit is sent to your server and, when enabled, to the AI provider. The app does not attach your location, household profile, or AQI sample. Do not enter names or private health details.
        </Text>
      </Card>
      <Text style={styles.disclaimer}>General environmental information only. This assistant does not diagnose, treat, or replace advice from a qualified health professional.</Text>
    </>
  );
}

function App() {
  const [screen, setScreen] = useState("home");
  const [carKm, setCarKm] = useState("5");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [answerMode, setAnswerMode] = useState("local");
  const [answerDetail, setAnswerDetail] = useState("");
  const [loading, setLoading] = useState(false);
  const { width } = useWindowDimensions();

  async function handleAsk() {
    if (!question.trim() || loading) return;
    setLoading(true);
    const result = await requestAdvice(question.trim());
    setAnswer(result.reply);
    setAnswerMode(result.mode);
    setAnswerDetail(result.detail);
    setLoading(false);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.page} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.appShell, width >= 860 ? styles.appShellWide : null]}>
          <AppHeader />
          <View style={styles.navigation}>
            {NAV_ITEMS.map((item) => (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityState={{ selected: screen === item.id }}
                onPress={() => setScreen(item.id)}
                style={[styles.navItem, screen === item.id ? styles.navItemActive : null]}
              >
                <Text style={[styles.navText, screen === item.id ? styles.navTextActive : null]}>
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.screenContent}>
            {screen === "home" ? <HomeScreen navigate={setScreen} /> : null}
            {screen === "indoor" ? <IndoorScreen /> : null}
            {screen === "routines" ? <RoutinesScreen navigate={setScreen} /> : null}
            {screen === "impact" ? <ImpactScreen carKm={carKm} setCarKm={setCarKm} /> : null}
            {screen === "assistant" ? (
              <AssistantScreen
                question={question}
                setQuestion={setQuestion}
                answer={answer}
                answerMode={answerMode}
                answerDetail={answerDetail}
                loading={loading}
                onAsk={handleAsk}
              />
            ) : null}
          </View>
          <View style={styles.footer}>
            <Text style={styles.footerText}>BreatheWise AI · Delhi starter · Demo data is never a live AQI reading.</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const COLORS = {
  page: "#F5F7F3",
  card: "#FFFFFF",
  ink: "#18251D",
  muted: "#607066",
  green: "#1F684A",
  greenDark: "#164C37",
  greenPale: "#E8F2EA",
  border: "#DCE5DD",
  amber: "#F6EAD4",
  amberInk: "#80521D",
  blue: "#E8EFF9",
};

const styles = {
  safeArea: { flex: 1, backgroundColor: COLORS.page },
  scrollContent: { flexGrow: 1, alignItems: "center", paddingHorizontal: 18, paddingTop: 18, paddingBottom: 32 },
  appShell: { width: "100%", maxWidth: 720 },
  appShellWide: { maxWidth: 840 },
  header: { minHeight: 58, flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 18, gap: 12 },
  brand: { color: COLORS.greenDark, fontSize: 23, fontWeight: "800", letterSpacing: -0.5 },
  location: { color: COLORS.muted, fontSize: 13, marginTop: 2 },
  demoBadge: { backgroundColor: "#FFF0D7", borderRadius: 20, paddingVertical: 8, paddingHorizontal: 11, borderWidth: 1, borderColor: "#EED5A9" },
  demoBadgeText: { color: COLORS.amberInk, fontSize: 10, fontWeight: "800", letterSpacing: 0.6 },
  navigation: { flexDirection: "row", flexWrap: "wrap", backgroundColor: "#EAF0EA", borderRadius: 16, padding: 5, gap: 4, marginBottom: 26 },
  navItem: { flexGrow: 1, minWidth: 70, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 8, alignItems: "center" },
  navItemActive: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border },
  navText: { color: COLORS.muted, fontSize: 12, fontWeight: "600" },
  navTextActive: { color: COLORS.greenDark, fontWeight: "800" },
  screenContent: { gap: 14 },
  sectionTitle: { marginBottom: 2, gap: 7 },
  eyebrow: { color: COLORS.green, fontSize: 11, fontWeight: "800", letterSpacing: 1 },
  h1: { color: COLORS.ink, fontSize: 30, fontWeight: "800", letterSpacing: -0.8, lineHeight: 36 },
  lead: { color: COLORS.muted, fontSize: 15, lineHeight: 23, maxWidth: 680 },
  card: { backgroundColor: COLORS.card, borderColor: COLORS.border, borderWidth: 1, borderRadius: 20, padding: 18, gap: 9, shadowColor: "#173622", shadowOpacity: 0.035, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 1 },
  aqiCard: { padding: 20, borderWidth: 0 },
  aqiPoor: { backgroundColor: "#F3E7D5" },
  aqiVeryPoor: { backgroundColor: "#F5DFD6" },
  aqiTopline: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  aqiEyebrow: { color: "#73562F", fontSize: 10, fontWeight: "800", letterSpacing: 0.8 },
  tag: { backgroundColor: "#F0F3EF", borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, alignSelf: "flex-start" },
  tagGreen: { backgroundColor: COLORS.greenPale },
  tagText: { color: COLORS.muted, fontSize: 10, fontWeight: "800", letterSpacing: 0.2 },
  tagGreenText: { color: COLORS.greenDark },
  aqiReadingRow: { flexDirection: "row", alignItems: "center", gap: 18, marginTop: 6 },
  aqiNumber: { color: COLORS.ink, fontSize: 58, lineHeight: 64, fontWeight: "800", letterSpacing: -2 },
  aqiLabel: { color: "#73562F", fontSize: 12, fontWeight: "700" },
  aqiDivider: { width: 1, height: 66, backgroundColor: "#D8C9AF" },
  aqiCategoryBlock: { flex: 1, gap: 5 },
  aqiCategory: { color: COLORS.ink, fontSize: 23, fontWeight: "800" },
  aqiExplanation: { color: "#73562F", fontSize: 13, lineHeight: 19, maxWidth: 300 },
  aqiFootnote: { color: "#73562F", fontSize: 11, lineHeight: 16, marginTop: 3 },
  highlightCard: { borderColor: "#C8DDCE", backgroundColor: "#FCFEFC" },
  cardHeadingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  cardEyebrow: { color: COLORS.green, fontSize: 10, fontWeight: "800", letterSpacing: 0.8 },
  cardTitle: { color: COLORS.ink, fontSize: 18, lineHeight: 24, fontWeight: "800" },
  body: { color: COLORS.muted, fontSize: 14, lineHeight: 21 },
  whyText: { color: COLORS.greenDark, fontSize: 12, lineHeight: 18, fontWeight: "600", marginTop: 2 },
  subheading: { color: COLORS.ink, fontSize: 17, fontWeight: "800", marginTop: 5 },
  quickGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  quickCard: { flexGrow: 1, flexBasis: 190, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: COLORS.border, borderRadius: 18, padding: 16, gap: 7 },
  quickKicker: { color: COLORS.green, fontSize: 9, fontWeight: "800", letterSpacing: 0.8 },
  quickTitle: { color: COLORS.ink, fontSize: 16, fontWeight: "800" },
  quickBody: { color: COLORS.muted, fontSize: 12, lineHeight: 18 },
  noteCard: { backgroundColor: "#EEF5F0", borderColor: "#D3E3D8" },
  noteTitle: { color: COLORS.greenDark, fontSize: 15, fontWeight: "800" },
  sourceNote: { color: COLORS.muted, fontSize: 11, lineHeight: 16 },
  routineCard: { backgroundColor: "#F4F8F4" },
  actionButton: { minHeight: 48, alignItems: "center", justifyContent: "center", paddingVertical: 12, paddingHorizontal: 18, backgroundColor: COLORS.green, borderRadius: 14, marginTop: 2 },
  actionButtonSecondary: { backgroundColor: COLORS.greenPale, borderWidth: 1, borderColor: "#C8DDCE" },
  actionButtonPressed: { opacity: 0.8 },
  actionButtonDisabled: { opacity: 0.55 },
  actionButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "800" },
  actionButtonSecondaryText: { color: COLORS.greenDark },
  impactHero: { alignItems: "center", backgroundColor: COLORS.greenDark, paddingVertical: 24 },
  impactNumber: { color: "#FFFFFF", fontSize: 42, fontWeight: "800", marginTop: 4 },
  impactCaption: { color: "#D9EBDD", fontSize: 13 },
  inputRow: { flexDirection: "row", alignItems: "center", gap: 10, marginVertical: 2 },
  numberInput: { width: 110, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, color: COLORS.ink, fontSize: 18, fontWeight: "700", backgroundColor: "#FFFFFF" },
  unitText: { color: COLORS.muted, fontSize: 14 },
  assumptionBox: { backgroundColor: "#F7F5EF", borderRadius: 12, padding: 12, gap: 4 },
  assumptionTitle: { color: COLORS.amberInk, fontSize: 12, fontWeight: "800" },
  assumptionText: { color: "#6F5D41", fontSize: 12, lineHeight: 18 },
  questionInput: { minHeight: 110, maxHeight: 180, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, padding: 13, color: COLORS.ink, fontSize: 14, lineHeight: 20, textAlignVertical: "top", backgroundColor: "#FFFFFF", marginTop: 3 },
  characterCount: { color: COLORS.muted, fontSize: 11, textAlign: "right" },
  loader: { marginTop: 8 },
  answerCard: { borderColor: "#C8DDCE", backgroundColor: "#FCFEFC" },
  disclaimer: { color: COLORS.muted, fontSize: 11, lineHeight: 17, paddingHorizontal: 3 },
  footer: { borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 14, marginTop: 28 },
  footerText: { color: COLORS.muted, fontSize: 10, lineHeight: 15, textAlign: "center" },
};

export default App;

