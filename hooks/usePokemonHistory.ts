import AsyncStorage from '@react-native-async-storage/async-storage'; //Decided to storeuser data in local storage to maintain the history of interactions
import { useCallback, useEffect, useState } from 'react';
import type { PokemonData } from './usePokemon';

const LIKED_KEY = '@pokeswipe/liked';
const DISLIKED_KEY = '@pokeswipe/disliked';

export interface PokemonHistoryItem extends PokemonData {
    timestamp: number;
}

export function usePokemonHistory() {
    const [likedPokemon, setLikedPokemon] = useState<PokemonHistoryItem[]>([]);
    const [dislikedPokemon, setDislikedPokemon] = useState<PokemonHistoryItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Load from storage on mount
    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            const [likedJson, dislikedJson] = await Promise.all([
                AsyncStorage.getItem(LIKED_KEY),
                AsyncStorage.getItem(DISLIKED_KEY),
            ]);

            if (likedJson) {
                setLikedPokemon(JSON.parse(likedJson));
            }
            if (dislikedJson) {
                setDislikedPokemon(JSON.parse(dislikedJson));
            }
        } catch (error) {
            console.error('Failed to load Pokemon history:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const addLiked = useCallback(async (pokemon: PokemonData) => {
        const historyItem: PokemonHistoryItem = {
            ...pokemon,
            timestamp: Date.now(),
        };

        setLikedPokemon((prev) => {
            // Avoid duplicates
            const filtered = prev.filter((p) => p.id !== pokemon.id);
            const updated = [historyItem, ...filtered];
            AsyncStorage.setItem(LIKED_KEY, JSON.stringify(updated));
            return updated;
        });

        // Remove from disliked if present
        setDislikedPokemon((prev) => {
            const filtered = prev.filter((p) => p.id !== pokemon.id);
            if (filtered.length !== prev.length) {
                AsyncStorage.setItem(DISLIKED_KEY, JSON.stringify(filtered));
            }
            return filtered;
        });
    }, []);

    const addDisliked = useCallback(async (pokemon: PokemonData) => {
        const historyItem: PokemonHistoryItem = {
            ...pokemon,
            timestamp: Date.now(),
        };

        setDislikedPokemon((prev) => {
            // Avoid duplicates
            const filtered = prev.filter((p) => p.id !== pokemon.id);
            const updated = [historyItem, ...filtered];
            AsyncStorage.setItem(DISLIKED_KEY, JSON.stringify(updated));
            return updated;
        });

        // Remove from liked if present
        setLikedPokemon((prev) => {
            const filtered = prev.filter((p) => p.id !== pokemon.id);
            if (filtered.length !== prev.length) {
                AsyncStorage.setItem(LIKED_KEY, JSON.stringify(filtered));
            }
            return filtered;
        });
    }, []);

    const clearHistory = useCallback(async () => {
        try {
            await Promise.all([
                AsyncStorage.removeItem(LIKED_KEY),
                AsyncStorage.removeItem(DISLIKED_KEY),
            ]);
            setLikedPokemon([]);
            setDislikedPokemon([]);
        } catch (error) {
            console.error('Failed to clear history:', error);
        }
    }, []);

    return {
        likedPokemon,
        dislikedPokemon,
        isLoading,
        addLiked,
        addDisliked,
        clearHistory,
    };
}
