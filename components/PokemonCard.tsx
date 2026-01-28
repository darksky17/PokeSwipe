import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    Extrapolate,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useTheme } from '../context/ThemeContext';
import type { PokemonData } from '../hooks/usePokemon';

interface PokemonCardProps {
    data: PokemonData;
    onLike?: () => void;
    onDislike?: () => void;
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

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = Math.min(SCREEN_WIDTH - 40, 380);
const END_POSITION = 200;
const MAX_ROTATION = 15;
const SWIPE_THRESHOLD = END_POSITION * 0.6;
export function PokemonCard({ data, onLike, onDislike }: PokemonCardProps) {
    const { colors, mode } = useTheme();
    const [imageLoaded, setImageLoaded] = useState(false);
    const primaryType = data.types[0]?.name || 'normal';
    const gradientColors = TYPE_COLORS[primaryType] || TYPE_COLORS.normal;
    const onLeft = useSharedValue(true);
    const position = useSharedValue(0);

    const panGesture = Gesture.Pan()
        .onUpdate((e) => {
            if (onLeft.value) {
                position.value = e.translationX;
            } else {
                position.value = END_POSITION + e.translationX;                  //Used React Native Reanimated for making the swipe feature
            }
        })
        .onEnd((e) => {
            if (position.value > SWIPE_THRESHOLD) {
                scheduleOnRN(onLike);
                position.value = withSpring(0);
            } else if (position.value < -SWIPE_THRESHOLD) {
                scheduleOnRN(onDislike);
                position.value = withSpring(0);
            } else {
                position.value = withSpring(0);
            }
        });

    const animatedStyle = useAnimatedStyle(() => {
        const rotation = interpolate(
            position.value,
            [-END_POSITION, 0, END_POSITION],
            [-MAX_ROTATION, 0, MAX_ROTATION],
            Extrapolate.CLAMP
        );

        return {
            transform: [
                { rotate: `${rotation}deg` },
                { translateX: position.value },
            ],
        };
    });

    useEffect(() => {
        setImageLoaded(false);

        Image.prefetch(data.imageUrl)
            .then(() => {
                setImageLoaded(true);
            })
            .catch((error) => {
                console.error('Failed to prefetch image:', error);

                setImageLoaded(true);
            });
    }, [data.imageUrl]);

    const formatName = (name: string) => {
        return name
            .split('-')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    if (!imageLoaded) {
        return null;
    }

    return (

        <GestureDetector gesture={panGesture}>
            <Animated.View style={[styles.cardContainer, animatedStyle, { shadowColor: colors.shadow }]}>
                <LinearGradient
                    colors={[gradientColors[0], gradientColors[1], colors.surface]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradientBackground}
                >
                    {/* Glass overlay */}
                    <View
                        style={[
                            styles.glassOverlay,
                            {
                                backgroundColor: mode === 'dark'
                                    ? 'rgba(0, 0, 0, 0.3)'
                                    : 'rgba(255, 255, 255, 0.3)',
                                borderColor: colors.border,
                            },
                        ]}
                    >
                        {/* Pokemon Image */}
                        <View style={styles.imageContainer}>
                            <Image
                                source={{ uri: data.imageUrl }}
                                style={styles.pokemonImage}
                                contentFit="contain"
                                transition={300}
                            />
                        </View>

                        {/* Pokemon ID Badge */}
                        <View style={[styles.idBadge, { backgroundColor: gradientColors[0] }]}>
                            <Text style={styles.idText}>#{data.id.toString().padStart(3, '0')}</Text>
                        </View>

                        {/* Pokemon Name */}
                        <Text style={[styles.pokemonName, { color: colors.text }]}>
                            {formatName(data.name)}
                        </Text>

                        {/* Types */}
                        <View style={styles.typesContainer}>
                            {data.types.map((type) => {
                                const typeColor = TYPE_COLORS[type.name]?.[0] || '#888';
                                return (
                                    <View
                                        key={type.name}
                                        style={[styles.typeBadge, { backgroundColor: typeColor }]}
                                    >
                                        <Text style={styles.typeText}>{formatName(type.name)}</Text>
                                    </View>
                                );
                            })}
                        </View>

                        {/* Abilities */}
                        <View style={styles.abilitiesSection}>
                            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                                Abilities
                            </Text>
                            <View style={styles.abilitiesContainer}>
                                {data.abilities.map((ability) => (
                                    <View
                                        key={ability.name}
                                        style={[
                                            styles.abilityBadge,
                                            {
                                                backgroundColor: colors.surfaceAlt,
                                                borderColor: ability.isHidden ? gradientColors[0] : 'transparent',
                                                borderWidth: ability.isHidden ? 1 : 0,
                                            },
                                        ]}
                                    >
                                        <Text style={[styles.abilityText, { color: colors.text }]}>
                                            {formatName(ability.name)}
                                        </Text>
                                        {ability.isHidden && (
                                            <Text style={[styles.hiddenLabel, { color: gradientColors[0] }]}>
                                                Hidden
                                            </Text>
                                        )}
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* Action Buttons */}
                        <View style={styles.buttonsContainer}>
                            <TouchableOpacity
                                style={[styles.actionButton, styles.dislikeButton]}
                                onPress={onDislike}
                                activeOpacity={0.8}
                            >

                                <Text style={styles.buttonText}>Dislike</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.actionButton, styles.likeButton]}
                                onPress={onLike}
                                activeOpacity={0.8}
                            >

                                <Text style={styles.buttonText}>Like</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </LinearGradient>
            </Animated.View>
        </GestureDetector>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        width: CARD_WIDTH,
        borderRadius: 24,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 15,
    },
    gradientBackground: {
        borderRadius: 24,
        overflow: 'hidden',
    },
    glassOverlay: {
        borderRadius: 24,
        borderWidth: 1,
        padding: 20,
        alignItems: 'center',
    },
    imageContainer: {
        width: 180,
        height: 180,
        marginTop: 10,
        marginBottom: 15,
    },
    pokemonImage: {
        width: '100%',
        height: '100%',
    },
    idBadge: {
        position: 'absolute',
        top: 15,
        right: 15,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    idText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 14,
    },
    pokemonName: {
        fontSize: 32,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: 12,
        letterSpacing: 0.5,
    },
    typesContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20,
    },
    typeBadge: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    typeText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    abilitiesSection: {
        width: '100%',
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 10,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    abilitiesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    abilityBadge: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    abilityText: {
        fontSize: 13,
        fontWeight: '500',
    },
    hiddenLabel: {
        fontSize: 10,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    buttonsContainer: {
        flexDirection: 'row',
        gap: "45%",
        marginTop: 10,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 30,
        paddingVertical: 14,
        borderRadius: 12,
    },
    likeButton: {
        backgroundColor: '#22c55e',
    },
    dislikeButton: {
        backgroundColor: '#ef4444',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
});
