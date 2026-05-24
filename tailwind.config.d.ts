declare const _default: {
    content: string[];
    theme: {
        extend: {
            fontFamily: {
                kanit: [string, string];
            };
            colors: {
                creator: {
                    bg: string;
                    panel: string;
                    line: string;
                    soft: string;
                    muted: string;
                };
            };
            boxShadow: {
                glow: string;
            };
            keyframes: {
                marquee: {
                    from: {
                        transform: string;
                    };
                    to: {
                        transform: string;
                    };
                };
                float: {
                    '0%, 100%': {
                        transform: string;
                    };
                    '50%': {
                        transform: string;
                    };
                };
            };
            animation: {
                marquee: string;
                float: string;
            };
        };
    };
    plugins: never[];
};
export default _default;
