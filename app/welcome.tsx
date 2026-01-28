import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";

import { useAppDispatch } from "../hooks/useRedux";
import { setHasSeenWelcome } from "../store/settingsSlice";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function WelcomeScreen() {
    const { colors } = useTheme();
    const dispatch = useAppDispatch();

    const handleGetStarted = () => {
        dispatch(setHasSeenWelcome(true));
        router.back();
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <LinearGradient
                colors={["#6366f1", "#8b5cf6", "#a855f7"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientBackground}
            >
                <SafeAreaView style={styles.safeArea}>
                    {/* Logo/Icon Section */}
                    <View style={styles.logoSection}>
                        <View style={styles.iconContainer}>
                            <Text style={styles.pokeball}>⚪</Text>
                        </View>
                        <Text style={styles.title}>PokéSwipe</Text>
                        <Text style={styles.subtitle}>
                            Discover and collect your favorite Pokémon
                        </Text>
                    </View>

                    {/* Features Section */}
                    <View style={styles.featuresSection}>
                        <View style={styles.featureItem}>
                            <View style={styles.featureIcon}>
                                <Ionicons name="heart" size={24} color="#fff" />
                            </View>
                            <View style={styles.featureText}>
                                <Text style={styles.featureTitle}>Swipe to Like</Text>
                                <Text style={styles.featureDescription}>
                                    Swipe right to like, left to pass
                                </Text>
                            </View>
                        </View>

                        <View style={styles.featureItem}>
                            <View style={styles.featureIcon}>
                                <Ionicons name="time" size={24} color="#fff" />
                            </View>
                            <View style={styles.featureText}>
                                <Text style={styles.featureTitle}>Track History</Text>
                                <Text style={styles.featureDescription}>
                                    View all your liked and passed Pokémon
                                </Text>
                            </View>
                        </View>

                        <View style={styles.featureItem}>
                            <View style={styles.featureIcon}>
                                <Ionicons name="sparkles" size={24} color="#fff" />
                            </View>
                            <View style={styles.featureText}>
                                <Text style={styles.featureTitle}>Discover New</Text>
                                <Text style={styles.featureDescription}>
                                    Explore 898 Pokémon from all generations
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* CTA Button */}
                    <View style={styles.ctaSection}>
                        <TouchableOpacity
                            style={styles.ctaButton}
                            onPress={handleGetStarted}
                            activeOpacity={0.9}
                        >
                            <Text style={styles.ctaText}>Get Started</Text>
                            <Ionicons name="arrow-forward" size={20} color="#6366f1" />
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradientBackground: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
        paddingHorizontal: 24,
    },
    logoSection: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },
    pokeball: {
        fontSize: 50,
    },
    title: {
        fontSize: 42,
        fontWeight: "800",
        color: "#fff",
        letterSpacing: 1,
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        color: "rgba(255, 255, 255, 0.8)",
        textAlign: "center",
        paddingHorizontal: 20,
    },
    featuresSection: {
        paddingVertical: 30,
        gap: 20,
    },
    featureItem: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        borderRadius: 16,
        padding: 16,
    },
    featureIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 16,
    },
    featureText: {
        flex: 1,
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#fff",
        marginBottom: 4,
    },
    featureDescription: {
        fontSize: 13,
        color: "rgba(255, 255, 255, 0.7)",
    },
    ctaSection: {
        paddingBottom: 40,
    },
    ctaButton: {
        flexDirection: "row",
        backgroundColor: "#fff",
        paddingVertical: 18,
        paddingHorizontal: 32,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    ctaText: {
        fontSize: 18,
        fontWeight: "700",
        color: "#6366f1",
    },
});
