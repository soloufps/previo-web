export const Validations = {
    isEmail: (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },
    minLength: (str, len) => {
        return str.length >= len;
    }
};
