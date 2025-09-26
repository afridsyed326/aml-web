import type { User } from "@/type/user.types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
    user: User | null;
}

const initialState: AuthState = {
    user: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setLogin(state, action: PayloadAction<User | null>) {
            state.user = action.payload;
        },
        setLogout(state) {
            state.user = null;
        },
    },
});

export const { setLogin, setLogout } = authSlice.actions;
export const selectAuth = (state: { auth: AuthState }) => state.auth;
export default authSlice.reducer;
