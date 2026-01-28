import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import type { PokemonHistoryItem } from '../store/pokemonHistorySlice';

interface MiniPokemonCardProps {
    pokemon: PokemonHistoryItem;
    type: 'liked' | 'disliked';
}

const TYPE_COLORS: Record<string, [string, string]> = {
    normal: ['#A8A878', '#C6C6A7'],
    fire: ['#F08030', '#F5AC78'],
    water: ['#6890F0', '#9DB7F5'],
    electric: ['#F8D030', '#FAE078'],
    grass: ['#78C850', '#A7DB8D'],
    ice: ['#98D8D8', '#BCE6E6'],
    fighting: ['#C03028', '#D67873'],
    poison: ['#A040A0', '#C183C1'],
    ground: ['#E0C068', '#EBD69D'],
    flying: ['#A890F0', '#C6B7F5'],
    psychic: ['#F85888', '#FA92B2'],
    bug: ['#A8B820', '#C6D16E'],
    rock: ['#B8A038', '#D1C17D'],
    ghost: ['#705898', '#A292BC'],
    dragon: ['#7038F8', '#A27DFA'],
    dark: ['#705848', '#A29288'],
    steel: ['#B8B8D0', '#D1D1E0'],
    fairy: ['#EE99AC', '#F4BDC9'],
};

export function MiniPokemonCard({ pokemon, type }: MiniPokemonCardProps) {
    const { colors, mode } = useTheme();
    const primaryType = pokemon.types[0]?.name || 'normal';
    const gradientColors = TYPE_COLORS[primaryType] || TYPE_COLORS.normal;

    const formatName = (name: string) => {
        return name
            .split('-')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    return (
        <View style={[styles.cardContainer, { shadowColor: colors.shadow }]}>
            <LinearGradient
                colors={[gradientColors[0], gradientColors[1], colors.surface]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientBackground}
            >
                <View
                    style={[
                        styles.glassOverlay,
                        {
                            backgroundColor:
                                mode === 'dark'
                                    ? 'rgba(0, 0, 0, 0.3)'
                                    : 'rgba(255, 255, 255, 0.3)',
                            borderColor: colors.border,
                        },
                    ]}
                >
                    {/* Pokemon Image */}
                    <Image
                        source={{ uri: pokemon.imageUrl }}
                        style={styles.pokemonImage}
                        contentFit="contain"
                        transition={200}
                    />

                    {/* Info Section */}
                    <View style={styles.infoSection}>
                        {/* ID Badge */}
                        <Text style={[styles.idText, { color: gradientColors[0] }]}>
                            #{pokemon.id.toString().padStart(3, '0')}
                        </Text>

                        {/* Name */}
                        <Text
                            style={[styles.pokemonName, { color: colors.text }]}
                            numberOfLines={1}
                        >
                            {formatName(pokemon.name)}
                        </Text>

                        {/* Types */}
                        <View style={styles.typesContainer}>
                            {pokemon.types.slice(0, 2).map((typeInfo) => {
                                const typeColor = TYPE_COLORS[typeInfo.name]?.[0] || '#888';
                                return (
                                    <View
                                        key={typeInfo.name}
                                        style={[styles.typeBadge, { backgroundColor: typeColor }]}
                                    >
                                        <Text style={styles.typeText}>
                                            {formatName(typeInfo.name)}
                                        </Text>
                                    </View>
                                );
                            })}
                        </View>
                    </View>

                    {/* Status Indicator */}
                    <View
                        style={[
                            styles.statusIndicator,
                            {
                                backgroundColor:
                                    type === 'liked' ? '#22c55e' : '#ef4444',
                            },
                        ]}
                    >
                        <Text style={styles.statusIcon}>
                            {type === 'liked' ? '♥' : '✕'}
                        </Text>
                    </View>
                </View>
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        borderRadius: 16,
        marginHorizontal: 16,
        marginVertical: 6,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
    gradientBackground: {
        borderRadius: 16,
        overflow: 'hidden',
    },
    glassOverlay: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 16,
        borderWidth: 1,
        padding: 12,
    },
    pokemonImage: {
        width: 70,
        height: 70,
    },
    infoSection: {
        flex: 1,
        marginLeft: 12,
    },
    idText: {
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 2,
    },
    pokemonName: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 6,
    },
    typesContainer: {
        flexDirection: 'row',
        gap: 6,
    },
    typeBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    typeText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '600',
    },
    statusIndicator: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statusIcon: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});
