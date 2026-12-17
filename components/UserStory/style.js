import {StyleSheet} from 'react-native';
import {getFontFamily} from '../../assets/fonts/helper';
// import {
//   horizontalScale,
//   scaleFontSize,
//   verticalScale
// } from '../../assets/styles/scaling';

const style = StyleSheet.create({
  storyContainer: {
    marginRight: 20
  },

  firstName: {
    fontFamily: getFontFamily('Inter', '500'),
    fontSize: 14,
    color: '#022150',
    marginTop: 8,
    textAlign: 'center'
  }

  // userImageContainer: {
  //   borderColor: '#F35BAC',
  //   borderWidth: 2,
  //   padding: 3,
  //   // width: 65,
  //   // height: 65,
  //   borderRadius: 65
  // },1

  // Image: {
  //   width: 65,
  //   height: 65
  //   //    borderRadius: 32.5
  // }
});

// import {StyleSheet} from 'react-native';
// import {getFontFamily} from '../../assets/fonts/helper';
// import {
//   horizontalScale,
//   scaleFontSize,
//   verticalScale
// } from '../../assets/styles/scaling';

// const style = StyleSheet.create({
//   storyContainer: {
//     marginRight: horizontalScale(20)
//   },

//   firstName: {
//     fontFamily: getFontFamily('Inter', '500'),
//     fontSize: scaleFontSize(14),
//     color: '#022150',
//     marginTop: verticalScale(8),
//     textAlign: 'center'
//   }
// });

export default style;
