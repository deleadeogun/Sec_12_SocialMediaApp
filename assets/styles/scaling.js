// import {Dimensions} from 'react-native';
// import DeviceInfo from 'react-native-device-info';

// const {width, height} = Dimensions.get('window');

// const isSmall = width < 375 && !DeviceInfo.hasNotch(); // 375 is the width of iPhones 6/7/8, which is considered a small screen size

// const guidelineBaseWidth = () => {
//   if (isSmall) {
//     return 330;
//   }
//   return 350;
// };

// const horizontalScale = size => (width / guidelineBaseWidth()) * size;

// const guidelineBaseHeight = () => {
//   if (isSmall) {
//     return 550;
//   } else if (width > 410) {
//     return 620;
//   }
//   return 680;
// };

// const verticalScale = size => (height / guidelineBaseHeight()) * size;

// const guidelineBaseFontSize = () => {
//   if (width > 410) {
//     return 430;
//   }
//   return 400;
// };

// const scaleFontSize = size => {
//   return Math.round((width / guidelineBaseFontSize()) * size);
// };
// å
// export {horizontalScale, verticalScale, scaleFontSize};
