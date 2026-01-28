import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    ActivityIndicator,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PokemonCard } from "../../components/PokemonCard";
import { useTheme } from "../../context/ThemeContext";
import { usePokemon } from "../../hooks/usePokemon";
import { useAppDispatch } from "../../hooks/useRedux";
import { addDisliked, addLiked } from "../../store/pokemonHistorySlice";

export default function SwipeScreen() {
    const { colors, mode, toggleTheme } = useTheme();
    const { data, isLoading, isError, error, fetchNewPokemon } = usePokemon();
    const dispatch = useAppDispatch();

    const handleLike = () => {
        if (data) {
            dispatch(addLiked(data));
            console.log(`Liked ${data.name}!`);
        }
        fetchNewPokemon();
    };

    const handleDislike = () => {
        if (data) {
            dispatch(addDisliked(data));
            console.log(`Disliked ${data.name}!`);
        }
        fetchNewPokemon();
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={mode === "dark" ? "light-content" : "dark-content"} />

            {/* Header */}
            <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text }]}>PokéSwipe</Text>
                <TouchableOpacity
                    style={[styles.themeToggle, { backgroundColor: colors.surface }]}
                    onPress={toggleTheme}
                    activeOpacity={0.8}
                >
                    <Ionicons
                        name={mode === "dark" ? "sunny" : "moon"}
                        size={24}
                        color={colors.accent}
                    />
                </TouchableOpacity>
            </View>

            {/* Main Content */}
            <View style={styles.content}>
                {isLoading && (
                    <View style={styles.centerContent}>
                        <ActivityIndicator size="large" color={colors.accent} />
                        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
                            Finding a Pokémon...
                        </Text>
                    </View>
                )}

                {isError && (
                    <View style={styles.centerContent}>
                        <Ionicons name="alert-circle" size={64} color="#ef4444" />
                        <Text style={[styles.errorText, { color: colors.text }]}>
                            Oops! Something went wrong
                        </Text>
                        <Text style={[styles.errorMessage, { color: colors.textSecondary }]}>
                            {error?.message}
                        </Text>
                        <TouchableOpacity
                            style={[styles.retryButton, { backgroundColor: colors.accent }]}
                            onPress={fetchNewPokemon}
                        >
                            <Text style={styles.retryButtonText}>Try Again</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {data && !isLoading && !isError && (
                    <PokemonCard
                        data={data}
                        onLike={handleLike}
                        onDislike={handleDislike}
                    />
                )}
            </View>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 15,
        paddingBottom: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: "800",
        letterSpacing: 1,
    },
    themeToggle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    content: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
    },
    centerContent: {
        alignItems: "center",
        gap: 12,
    },
    loadingText: {
        fontSize: 16,
        marginTop: 10,
    },
    errorText: {
        fontSize: 20,
        fontWeight: "700",
        marginTop: 10,
    },
    errorMessage: {
        fontSize: 14,
        textAlign: "center",
    },
    retryButton: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 25,
        marginTop: 15,
    },
    retryButtonText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
    },
    refreshButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingHorizontal: 20,
        paddingVertical: 12,
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 25,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    refreshText: {
        fontWeight: "600",
        fontSize: 15,
    },
});
