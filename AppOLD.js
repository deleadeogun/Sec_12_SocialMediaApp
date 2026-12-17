import React, {useState, useEffect} from 'react';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import Title from './componentsOLD/Title/Title';
import {
  FlatList,
  // Pressable,
  Text,
  TouchableOpacity,
  View,
  // Dimensions,
  // Switch,
  // Platform,
  StatusBar
} from 'react-native';
import {FontAwesomeIcon} from '@fortawesome/react-native-fontawesome';
import {faEnvelope} from '@fortawesome/free-solid-svg-icons/faEnvelope';
import globalStyle from './assets/styles/globalStyle';
import UserStory from './componentsOLD/UserStory/UserStory';
import UserPost from './componentsOLD/UserPost/UserPost';
import {scaleFontSize} from './assets/styles/scaling';

const App = () => {
  const userStories = [
    {
      id: 1,
      firstName: 'Joseph',
      profileImage: require('./assets/images/default_profile.png')
    },

    {
      id: 2,
      firstName: 'Angel',
      profileImage: require('./assets/images/default_profile.png')
    },

    {
      id: 3,
      firstName: 'White',
      profileImage: require('./assets/images/default_profile.png')
    },

    {
      id: 4,
      firstName: 'Oliver',
      profileImage: require('./assets/images/default_profile.png')
    },

    {
      id: 5,
      firstName: 'Nata',
      profileImage: require('./assets/images/default_profile.png')
    },

    {
      id: 6,
      firstName: 'Nicholas',
      profileImage: require('./assets/images/default_profile.png')
    },

    {
      id: 7,
      firstName: 'Nino',
      profileImage: require('./assets/images/default_profile.png')
    },

    {
      id: 8,
      firstName: 'Nana',
      profileImage: require('./assets/images/default_profile.png')
    },

    {
      id: 9,
      firstName: 'Adam',
      profileImage: require('./assets/images/default_profile.png')
    },

    {
      id: 10,
      firstName: 'Najia',
      profileImage: require('./assets/images/default_profile.png')
    }
  ];

  const userPosts = [
    {
      firstName: 'Allison',
      lastName: 'Becker',
      location: 'Boston, MA',
      likes: 1201,
      comments: 24,
      bookmarks: 55,
      image: require('./assets/images/default_post.png'),
      profileImage: require('./assets/images/default_profile.png'),
      id: 1
    },

    {
      firstName: 'Jenifer',
      lastName: 'Wilkson',
      location: 'Boston, MA',
      likes: 1301,
      comments: 25,
      bookmarks: 70,
      image: require('./assets/images/default_post.png'),
      profileImage: require('./assets/images/default_profile.png'),
      id: 2
    },

    {
      firstName: 'Adam',
      lastName: 'Spera',
      location: 'Worcester, MA',
      likes: 100,
      comments: 8,
      bookmarks: 3,
      image: require('./assets/images/default_post.png'),
      profileImage: require('./assets/images/default_profile.png'),
      id: 3
    },

    {
      firstName: 'Nata',
      lastName: 'Vacheishvili',
      location: 'New York, NY',
      likes: 200,
      comments: 16,
      bookmarks: 6,
      image: require('./assets/images/default_post.png'),
      profileImage: require('./assets/images/default_profile.png'),
      id: 4
    },

    {
      firstName: 'Nicholas',
      lastName: 'Namoradze',
      location: 'Berlin, Germany',
      likes: 2000,
      comments: 32,
      image: require('./assets/images/default_post.png'),
      profileImage: require('./assets/images/default_profile.png'),
      bookmarks: 12,
      id: 5
    }
  ];

  //--------

  const userStoriesPageSize = 4;

  const [userStoriesCurrentPage, setUserStoriesCurrentPage] = useState(1);
  const [userStoriesRenderedData, setUserStoriesRenderedData] = useState([]);
  const [isLoadingUserStories, setIsLoadingUserStories] = useState(false);

  const userPostsPageSize = 2;

  const [userPostsCurrentPage, setUserPostsCurrentPage] = useState(1);
  const [userPostsRenderedData, setUserPostsRenderedData] = useState([]);
  const [isLoadingUserPosts, setIsLoadingUserPosts] = useState(false);

  // const [screenData, setScreenData] = useState(Dimensions.get('screen'));
  // // const [screenData, setScreenData] = useState(useWindowDimensions());

  // const {width, height} = Dimensions.get('screen');

  // console.log('width', width);
  // console.log('height', height);
  // console.log('screenData', screenData);

  // -----------------

  // const [isOn, setIsOn] = useState(false);
  // console.log(Platform);

  // ----------------- */

  const pagination = (database, currentPage, pageSize) => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    if (startIndex >= database.length) {
      return [];
    }
    return database.slice(startIndex, endIndex);
  };

  useEffect(() => {
    setIsLoadingUserStories(true);
    const getInitialData = pagination(userStories, 1, userStoriesPageSize);
    setUserStoriesRenderedData(getInitialData);
    setIsLoadingUserStories(false);

    setIsLoadingUserPosts(true);
    const getInitialDataPosts = pagination(userPosts, 1, userPostsPageSize);
    setUserPostsRenderedData(getInitialDataPosts);
    setIsLoadingUserPosts(false);

    // Dimensions.addEventListener('change', result => {
    //   setScreenData(result.screen);
    // });
  }, []);

  // console.log(Platform);

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        {/* <StatusBar backgroundColor={'red'} barStyle="dark-content" /> */}

        {/* <View
          style={{
            backgroundColor: 'red',
            width: screenData.width / 2,
            height: screenData.height / 2,
          }}>
          <Text>This box will have half of the screen width and height</Text>
        </View> */}
        <View>
          <FlatList
            ListHeaderComponent={
              <>
                <View style={globalStyle.header}>
                  <Title title="Let's Explore" />
                  <TouchableOpacity style={globalStyle.messageIcon}>
                    {/* or <Pressable> can be used instead of <TouchableOpacity> */}
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      size={scaleFontSize(20)}
                      color="#898DAE"
                    />
                    {/* </Pressable> */}
                    <View style={globalStyle.messageNumberContainer}>
                      <Text style={globalStyle.messageNumber}>2</Text>
                    </View>
                  </TouchableOpacity>
                </View>

                {/* ----------------- */}
                {/* <View
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                  }}>
                  <Switch
                    value={isOn}
                    style={
                      Platform.OS === 'android' && {
                        transform: [{scaleX: 1.5}, {scaleY: 1.5}],
                      }
                    }
                    trackColor={
                      Platform.OS === 'ios' && {
                        false: '#767577',
                        true: '#81b0ff',
                      }
                    }
                    onValueChange={value => setIsOn(value)}
                  />
                </View> */}

                {/* ----------------- */}

                <View style={globalStyle.userStoryContainer}>
                  <FlatList
                    onEndReachedThreshold={0.5}
                    onEndReached={() => {
                      console.log('We have reached the end');
                      if (isLoadingUserStories) {
                        return;
                      }
                      setIsLoadingUserStories(true);

                      const contentToAppend = pagination(
                        userStories,
                        userStoriesCurrentPage + 1,
                        userStoriesPageSize
                      );

                      if (contentToAppend.length > 0) {
                        setUserStoriesCurrentPage(userStoriesCurrentPage + 1);
                        setUserStoriesRenderedData(prevData => [
                          ...prevData,
                          ...contentToAppend
                        ]);
                      }
                      // Handle end reached logic here
                      setIsLoadingUserStories(false);
                    }}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    data={userStoriesRenderedData}
                    renderItem={({item}) => (
                      <UserStory
                        key={'userStory' + item.id}
                        firstName={item.firstName}
                        profileImage={item.profileImage}
                      />
                    )}
                    // keyExtractor={(item) => item.id.toString()}
                  />
                </View>
              </>
            }
            data={userPostsRenderedData}
            onEndReachedThreshold={0.5}
            onEndReached={() => {
              console.log('We have reached the end of posts');
              if (isLoadingUserPosts) {
                return;
              }
              setIsLoadingUserPosts(true);

              console.log(
                'Fething more data for you ',
                userPostsCurrentPage + 1
              );

              const contentToAppend = pagination(
                userPosts,
                userPostsCurrentPage + 1,
                userPostsPageSize
              );

              if (contentToAppend.length > 0) {
                setUserPostsCurrentPage(userPostsCurrentPage + 1);
                setUserPostsRenderedData(prev => [...prev, ...contentToAppend]);
              }
              setIsLoadingUserPosts(false);
            }}
            showVerticalScrollIndicator={false}
            renderItem={({item}) => (
              <View style={globalStyle.userPostContainer}>
                <UserPost
                  key={'userPost' + item.id}
                  firstName={item.firstName}
                  lastName={item.lastName}
                  location={item.location}
                  image={item.image}
                  likes={item.likes}
                  comments={item.comments}
                  bookmarks={item.bookmarks}
                  profileImage={item.profileImage}
                />
              </View>
            )}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
