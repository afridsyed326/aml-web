import { queryClient, useApiMutation } from "@/api/useQueryClient";
import { useAuth } from "@/context/AuthContext";
import { setLogin } from "@/store/slices/authSlice";
import type { User } from "@/type/user.types";
import { useDispatch } from "react-redux";

export const useAuthFeature = () => {
    const dispatch = useDispatch();
    const { login } = useAuth();

    const loginMutation = () => {
        return useApiMutation<
            { user: User; access_token: string },
            { email: string; password: string }
        >("/auth/login", {
            onSuccess: (data) => {
                dispatch(setLogin(data.user));
                login(data.access_token, data.user);
                queryClient.invalidateQueries({ queryKey: ["users"] });
            },
            onError: (error) => {
                console.error("Failed to create user:", error);
            },
        });
    };

    return {
        loginMutation: loginMutation(),
    };
};
