import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { PokemonData } from '../hooks/usePokemon';

export interface PokemonHistoryItem extends PokemonData {
    timestamp: number;
}

interface PokemonHistoryState {
    liked: PokemonHistoryItem[];
    disliked: PokemonHistoryItem[];
}

const initialState: PokemonHistoryState = {
    liked: [],
    disliked: [],
};

const pokemonHistorySlice = createSlice({
    name: 'pokemonHistory',
    initialState,
    reducers: {
        addLiked: (state, action: PayloadAction<PokemonData>) => {
            const historyItem: PokemonHistoryItem = {
                ...action.payload,
                timestamp: Date.now(),
            };
            // Remove duplicates
            state.liked = state.liked.filter((p) => p.id !== action.payload.id);
            // Add to front
            state.liked.unshift(historyItem);
            // Remove from disliked if present
            state.disliked = state.disliked.filter((p) => p.id !== action.payload.id);
        },
        addDisliked: (state, action: PayloadAction<PokemonData>) => {
            const historyItem: PokemonHistoryItem = {
                ...action.payload,
                timestamp: Date.now(),
            };
            // Remove duplicates
            state.disliked = state.disliked.filter((p) => p.id !== action.payload.id);
            // Add to front
            state.disliked.unshift(historyItem);
            // Remove from liked if present
            state.liked = state.liked.filter((p) => p.id !== action.payload.id);
        },
        clearHistory: (state) => {
            state.liked = [];
            state.disliked = [];
        },
    },
});

export const { addLiked, addDisliked, clearHistory } = pokemonHistorySlice.actions;
export default pokemonHistorySlice.reducer;
