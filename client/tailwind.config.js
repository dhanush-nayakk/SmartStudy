/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Engineering-pad palette
                paper: '#EDF1E8',      // page surface
                grid: '#D6E0D1',       // quad-ruled grid lines
                line: '#C3CEBE',       // borders, rules
                sheet: '#FBFCF8',      // photocopy-white sheets
                ink: {
                    DEFAULT: '#23292D', // graphite text
                    soft: '#5A646A',
                },
                pen: {
                    DEFAULT: '#2240A6', // ballpoint blue: actions, links
                    dark: '#18307F',
                },
                marker: '#F4E35A',     // highlighter: your state
                redpen: '#C2343E',     // margin line, counts, errors
            },
            fontFamily: {
                sans: ['"Atkinson Hyperlegible Next"', 'system-ui', 'sans-serif'],
                display: ['"Zilla Slab"', 'Georgia', 'serif'],
            },
            boxShadow: {
                sheet: '0 1px 0 #C3CEBE, 3px 4px 0 rgba(35, 41, 45, 0.05)',
                lifted: '0 1px 0 #C3CEBE, 6px 10px 18px rgba(35, 41, 45, 0.10)',
            },
            borderRadius: {
                paper: '3px',
            },
        },
    },
    plugins: [],
}
