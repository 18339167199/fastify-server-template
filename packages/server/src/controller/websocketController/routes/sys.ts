export const login = {
    auth: false,
    handler() {
        return { error: 0 };
    }
};

export const timestamp = {
    auth: false,
    handler() {
        return {
            error: 0,
            data: {
                timestamp: Date.now()
            }
        };
    }
};
