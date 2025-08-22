// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
// //   theme: {
// //     extend: {},
// //   },
// //   plugins: [],
// // }
// theme: {
//   extend: {
//     animation: {
//       'fade-in-scale': 'fadeInScale 1.5s ease-out forwards',
//       'slide-up': 'slideUp 1s ease-out forwards',
//     },
//     keyframes: {
//       fadeInScale: {
//         '0%': { opacity: '0', transform: 'scale(0.95)' },
//         '100%': { opacity: '1', transform: 'scale(1)' },
//       },
//       slideUp: {
//         '0%': { opacity: '0', transform: 'translateY(20px)' },
//         '100%': { opacity: '1', transform: 'translateY(0)' },
//       },
//     },
//   },
// },
// plugins: [],
// };




/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in-scale': 'fadeInScale 1.5s ease-out forwards',
        'slide-up': 'slideUp 1s ease-out forwards',
        'fade-in': 'fadeIn 1.5s ease-in forwards',
        'fade-in-up': 'fadeInUp 1s ease-out forwards',
      },
      keyframes: {
        fadeInScale: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
