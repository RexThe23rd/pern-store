import { create } from 'zustand';
import axios from 'axios';
import toast from 'react-hot-toast';
axios.defaults.withCredentials = true;

const BASE_URL = import.meta.env.MODE === "development" ? 'http://localhost:3000' : '';

export const useAuthStore = create((set, get) => ({
    user: null,
    loading: false,
    error: null,

    formData: {
        username: '',
        email: '',
        password: ''
    },

    setFormData: (formData) => set({ formData }),

    resetForm: () => set({
        formData: {
            username: '',
            email: '',
            password: ''
        }
    }),

    register: async (e) => {
        e.preventDefault();
        set({ loading: true, error: null });

        try {
            const { formData } = get();

            const response = await axios.post(
                `${BASE_URL}/api/auth/register`,
                formData,
            );

            set({ user: response.data.data });

            get().resetForm();

            toast.success('Account created successfully.');

            document.getElementById('sign-in-modal')?.close();

        } catch (err) {
            console.error('Registration error:', err);

            const message = err.response?.data?.message
                || 'Something went wrong during registration.';

            set({ error: message });
            toast.error(message);

        } finally {
            set({ loading: false });
        }
    },

    login: async (e) => {
        e.preventDefault();
        set({ loading: true, error: null });

        try {
            const { formData } = get();

            const response = await axios.post(
                `${BASE_URL}/api/auth/login`,
                {
                    email: formData.email,
                    password: formData.password
                },
                
            );

            set({ user: response.data.data });

            get().resetForm();

            toast.success('Logged in successfully.');

            document.getElementById('sign-in-modal')?.close();

        } catch (err) {
            console.error('Login error:', err);

            const message = err.response?.data?.message
                || 'Something went wrong during login.';

            set({ error: message });
            toast.error(message);

        } finally {
            set({ loading: false });
        }
    },

    logout: async () => {
        set({ loading: true, error: null });

        try {
            await axios.post(`${BASE_URL}/api/auth/logout`);

            set({ user: null });

            toast.success('Logged out successfully.');

        } catch (err) {
            console.error('Logout error:', err);

            const message = err.response?.data?.message
                || 'Something went wrong during logout.';

            set({ error: message });
            toast.error(message);

        } finally {
            set({ loading: false });
        }
    },

    checkAuth: async () => {
        set({ loading: true });

        try {
            const response = await axios.get(
                `${BASE_URL}/api/auth/me`
            );

            set({ user: response.data.data });

        } catch (err) {
            set({ user: null });

            if (err.response?.status !== 401) {
                console.error('Authentication check failed:', err);
            }

        } finally {
            set({ loading: false });
        }
    },

}));