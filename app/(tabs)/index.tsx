import { Image } from 'expo-image';
import * as LiveActivity from "expo-live-activity";
import { Button, StyleSheet } from 'react-native';


import ParallaxScrollView from '@/components/ParallaxScrollView';

export default function HomeScreen() {

    const state = {
    title: "Title",
    subtitle: "This is a subtitle",
    date: new Date(Date.now() + 60 * 1000 * 5).getTime(),
    imageName: "live_activity_image",
    dynamicIslandImageName: "dynamic_island_image"
  };

  const config: LiveActivity.LiveActivityConfig = {
    backgroundColor: "#FFFFFF",
    titleColor: "#000000",
    subtitleColor: "#333333",
    progressViewTint: "#4CAF50",
    progressViewLabelColor: "#FFFFFF",
    deepLinkUrl: "/explore",
    timerType: "circular"
  };
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <Button onPress={()=> {
        const activityId = LiveActivity.startActivity(state, config);
        console.log(activityId)
      }} title='start la'/>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
