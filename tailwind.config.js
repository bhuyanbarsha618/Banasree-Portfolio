export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                kanit: ['Kanit', 'sans-serif']
            },
            colors: {
                creator: {
                    bg: '#0C0C0C',
                    panel: '#141414',
                    line: '#252525',
                    soft: '#BBCCD7',
                    muted: '#646973'
                }
            },
            boxShadow: {
                glow: '0 30px 120px rgba(187, 204, 215, 0.16)'
            },
            keyframes: {
                marquee: {
                    from: { transform: 'translateX(0)' },
                    to: { transform: 'translateX(-50%)' }
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
                    '50%': { transform: 'translateY(-18px) rotate(4deg)' }
                }
            },
            animation: {
                marquee: 'marquee 26s linear infinite',
                float: 'float 6s ease-in-out infinite'
            }
        }
    },
    plugins: []
};
