import { Text } from "@/components/ui/text";
import { Pressable, View, Button as RNButton } from "react-native";



import { Button } from "@/components/ui/button";

import { useStyleTarget } from '@/hooks';

export default function HomePage() {
  const { styles } = useStyleTarget('home');

  return (
    <View>
      <Text>
        This is an app!
        {'\nWelcome to the home screen!!\n'}
      </Text>
      <Pressable
        style={({ pressed }) => ({
          ...styles.title,

          backgroundColor: pressed ? 'red' : 'blue',
        })}
      >
        <Text>Hi</Text>
      </Pressable>
      <Button variant={'default'}>
        {' '}
        <Text>Press me!(I do nothing)</Text>
      </Button>
      <Button>
        {' '}
        <Text>Press me!(I do nothing)</Text>
      </Button>
      <Button variant={'outline'}>
        {' '}
        <Text>Press me!(I do nothing)</Text>
      </Button>
      <Button variant={'destructive'}>
        {' '}
        <Text>Press me!(I do nothing)</Text>
      </Button>
      <Button variant={'ghost'}>
        {' '}
        <Text>Press me!(I do nothing)</Text>
      </Button>
      <Button variant={'secondary'}>
        {' '}
        <Text>Press me!(I do nothing)</Text>
      </Button>
      <Button variant={'link'}>
        {' '}
        <Text>Press me!(I do nothing)</Text>
      </Button>

      <RNButton title="IO" onPress={() => alert('YO')} />
    </View>
  );
}
