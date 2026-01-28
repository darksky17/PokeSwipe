import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SettingsState {
    hasSeenWelcome: boolean;
}

const initialState: SettingsState = {
    hasSeenWelcome: false,
};

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setHasSeenWelcome: (state, action: PayloadAction<boolean>) => {
            state.hasSeenWelcome = action.payload;
        },
    },
});

export const { setHasSeenWelcome } = settingsSlice.actions;
export default settingsSlice.reducer;
