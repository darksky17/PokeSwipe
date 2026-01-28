import { Ionicons } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import {
    FlatList,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MiniPokemonCard } from "../../components/MiniPokemonCard";
import { useTheme } from "../../context/ThemeContext";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { clearHistory, PokemonHistoryItem } from "../../store/pokemonHistorySlice";

type FilterType = "all" | "liked" | "disliked";

interface HistoryItem {
    pokemon: PokemonHistoryItem;
    type: "liked" | "disliked";
}

export default function HistoryScreen() {
    const { colors, mode, toggleTheme } = useTheme();
    const likedPokemon = useAppSelector((state) => state.pokemonHistory.liked);
    const dislikedPokemon = useAppSelector((state) => state.pokemonHistory.disliked);
    const dispatch = useAppDispatch();
    const [filter, setFilter] = useState<FilterType>("all");

    const filteredHistory = useMemo(() => {
        const liked: HistoryItem[] = likedPokemon.map((p) => ({
            pokemon: p,
            type: "liked" as const,
        }));
        const disliked: HistoryItem[] = dislikedPokemon.map((p) => ({
            pokemon: p,
            type: "disliked" as const,
        }));

        switch (filter) {
            case "liked":
                return liked;
            case "disliked":
                return disliked;
            case "all":
            default:
                // Combine and sort by timestamp
                return [...liked, ...disliked].sort(
                    (a, b) => b.pokemon.timestamp - a.pokemon.timestamp
                );
        }
    }, [likedPokemon, dislikedPokemon, filter]);

    const FilterButton = ({
        type,
        label,
        icon,
        count,
    }: {
        type: FilterType;
        label: string;
        icon: string;
        count: number;
    }) => {
        const isActive = filter === type;
        return (
            <TouchableOpacity
                style={[
                    styles.filterButton,
                    {
                        backgroundColor: isActive ? colors.accent : colors.surface,
                        borderColor: colors.border,
                    },
                ]}
                onPress={() => setFilter(type)}
                activeOpacity={0.8}
            >
                <Ionicons
                    name={icon as any}
                    size={18}
                    color={isActive ? "#fff" : colors.textSecondary}
                />
                <Text
                    style={[
                        styles.filterButtonText,
                        { color: isActive ? "#fff" : colors.text },
                    ]}
                >
                    {label}
                </Text>
                <View
                    style={[
                        styles.countBadge,
                        {
                            backgroundColor: isActive
                                ? "rgba(255,255,255,0.3)"
                                : colors.surfaceAlt,
                        },
                    ]}
                >
                    <Text
                        style={[
                            styles.countText,
                            { color: isActive ? "#fff" : colors.textSecondary },
                        ]}
                    >
                        {count}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };

    const renderItem = ({ item }: { item: HistoryItem }) => (
        <MiniPokemonCard pokemon={item.pokemon} type={item.type} />
    );

    const totalCount = likedPokemon.length + dislikedPokemon.length;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={mode === "dark" ? "light-content" : "dark-content"} />

            {/* Header */}
            <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text }]}>History</Text>
                <View style={styles.headerButtons}>
                    {totalCount > 0 && (
                        <TouchableOpacity
                            style={[styles.clearButton, { backgroundColor: colors.surface }]}
                            onPress={() => dispatch(clearHistory())}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="trash-outline" size={20} color="#ef4444" />
                        </TouchableOpacity>
                    )}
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
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterContainer}>
                <FilterButton
                    type="all"
                    label="All"
                    icon="apps"
                    count={totalCount}
                />
                <FilterButton
                    type="liked"
                    label="Liked"
                    icon="heart"
                    count={likedPokemon.length}
                />
                <FilterButton
                    type="disliked"
                    label="Disliked"
                    icon="close-circle"
                    count={dislikedPokemon.length}
                />
            </View>

            {/* Content */}
            {filteredHistory.length === 0 ? (
                <View style={styles.centerContent}>
                    <Ionicons
                        name={
                            filter === "liked"
                                ? "heart-outline"
                                : filter === "disliked"
                                    ? "close-circle-outline"
                                    : "time-outline"
                        }
                        size={80}
                        color={colors.textSecondary}
                    />
                    <Text style={[styles.emptyText, { color: colors.text }]}>
                        {filter === "liked"
                            ? "No liked Pokémon yet"
                            : filter === "disliked"
                                ? "No disliked Pokémon yet"
                                : "No history yet"}
                    </Text>
                    <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
                        Start swiping to build your collection!
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={filteredHistory}
                    renderItem={renderItem}
                    keyExtractor={(item) => `${item.type}-${item.pokemon.id}`}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                />
            )}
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
    headerButtons: {
        flexDirection: "row",
        gap: 10,
    },
    clearButton: {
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
    filterContainer: {
        flexDirection: "row",
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 10,
    },
    filterButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 12,
        borderWidth: 1,
        gap: 6,
    },
    filterButtonText: {
        fontSize: 13,
        fontWeight: "600",
    },
    countBadge: {
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 8,
        minWidth: 22,
        alignItems: "center",
    },
    countText: {
        fontSize: 11,
        fontWeight: "700",
    },
    centerContent: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 12,
    },
    loadingText: {
        fontSize: 16,
        marginTop: 10,
    },
    emptyText: {
        fontSize: 20,
        fontWeight: "700",
        marginTop: 10,
    },
    emptySubtext: {
        fontSize: 14,
        textAlign: "center",
        paddingHorizontal: 40,
    },
    listContainer: {
        paddingVertical: 8,
        paddingBottom: 20,
    },
});
