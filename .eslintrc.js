module.exports = {
  root: true,
  extends: '@react-native',
  //Add this section
  // --------
  plugins: ['prettier'],
  rules: {
    'prettier/prettier': [
      'error',
      {
        endOfLine: 'auto',
      },
    ],
  },
  // --------
};
