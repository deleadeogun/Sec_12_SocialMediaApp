import {StyleSheet} from 'react-native';
import {getFontFamily} from '../fonts/helper';

// import {
//   horizontalScale,
//   scaleFontSize,
//   verticalScale
// } from './styles copy/scaling';

const globalStyle = StyleSheet.create({
  header: {
    marginLeft: 27,
    marginRight: 17,
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'

    // marginLeft: horizontalScale(27),
    // marginRight: horizontalScale(17),
    // marginTop: verticalScale(30),
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    // alignItems: 'center',
  },

  messageIcon: {
    padding: 14,
    backgroundColor: '#dddeee',
    borderRadius: 100

    // padding: horizontalScale(14),
    // backgroundColor: '#e7ecef',
    // borderRadius: horizontalScale(100)
  },

  messageNumberContainer: {
    backgroundColor: '#F35BAC',
    borderRadius: 12,
    width: 14,
    height: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 11,
    right: 8

    //   backgroundColor: '#F35BAC',
    //   borderRadius: horizontalScale(12),
    //   width: horizontalScale(12),
    //   height: horizontalScale(12),
    //   flexDirection: 'row',
    //   justifyContent: 'center',
    //   alignItems: 'center',
    //   position: 'absolute',
    //   top: verticalScale(10),
    //   right: horizontalScale(8)
  },

  messageNumber: {
    color: '#FFFFFF',
    fontSize: 8,
    fontFamily: getFontFamily('Inter', '600')
    // paddingHorizontal: 4,
    // paddingVertical: 2,

    //   color: '#FFFFFF',
    //   fontSize: scaleFontSize(8),
    //   fontFamily: getFontFamily('Inter', '600')
    //   // paddingHorizontal: 4,
    //   // paddingVertical: 2,
  },

  userStoryContainer: {
    marginTop: 20,
    marginHorizontal: 28
  },

  // userStoryContainer: {
  //   marginTop: verticalScale(20),
  //   marginHorizontal: horizontalScale(28)
  // },

  userPostContainer: {
    marginHorizontal: 24
  }

  // userPostContainer: {
  //   marginHorizontal: horizontalScale(24)
  // }
});

export default globalStyle;
