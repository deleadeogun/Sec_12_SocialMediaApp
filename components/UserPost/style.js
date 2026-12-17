import {StyleSheet} from 'react-native';
import {getFontFamily} from '../../assets/fonts/helper';
// import {
//   horizontalScale,
//   scaleFontSize,
//   verticalScale
// } from '../../assets/styles/scaling';

const style = StyleSheet.create({
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  //   userTextContainer: {
  //     justifyContent: 'center',
  //     marginLeft: horizontalScale(10)
  //   },
  userTextContainer: {
    justifyContent: 'center',
    marginLeft: 10
  },

  user: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  userName: {
    color: '#000',
    fontFamily: getFontFamily('Inter24pt', 600),
    fontSize: 16
  },

  //   userName: {
  //     color: '#000',
  //     fontFamily: getFontFamily('Inter24pt', 600),
  //     fontSize: scaleFontSize(16)
  //   },

  location: {
    color: '#79869F',
    fontFamily: getFontFamily('Inter24pt', 400),
    fontSize: 12,
    marginTop: 5
    // marginLeft: -4
  },

  //   location: {
  //     color: '#79869F',
  //     fontFamily: getFontFamily('Inter24pt', 400),
  //     fontSize: scaleFontSize(12),
  //     marginTop: verticalScale(5)
  //     // marginLeft: -4,
  //   },

  postImage: {
    alignItems: 'center',
    marginVertical: 20
  },

  postImageContainer: {
    alignItems: 'center',
    marginTop: 20
    // marginVertical: 20
  },

  //   postImageContainer: {
  //     alignItems: 'center',
  //     marginVertical: verticalScale(20)
  //   },

  userPostContainer: {
    marginTop: 35,
    borderBottomWidth: 3,
    paddingBottom: 20,
    borderBottomColor: '#423eba29'
    //    marginLeft: 27,
    //  marginRight: 17

    //         marginTop: verticalScale(35),
    //   borderBottomWidth: 3,
    //   paddingBottom: verticalScale(20),
    //   borderBottomColor: '#423eba29'
  },

  userPostStats: {marginLeft: 10, flexDirection: 'row'},

  //   userPostStat: {marginLeft: horizontalScale(10), flexDirection: 'row'},

  userPostStatButton: {
    flexDirection: 'row'
    // alignItems: 'center',
    // marginRight: 20
  },

  userPostStatButtonRight: {
    flexDirection: 'row',
    marginLeft: 27
    // alignItems: 'center',
    // marginRight: 20
  },

  userPostStatText: {marginLeft: 3, color: '#79869F'}

  //   userPostStatText: {marginLeft: horizontalScale(3), color: '#79869F'}
});

export default style;
