import { Image } from 'expo-image';
import { Button, StyleSheet, Text, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D1FAE5', dark: '#064E3B' }}
      headerImage={
        <Image
          source={{ uri: 'https://static.vecteezy.com/ti/vetor-gratis/p1/6569426-feliz-pascoa-padrao-horizontal-sem-costura-com-ovos-cenouras-flores-e-coelhos-silhueta-preto-e-branco-vetor.jpg' }}
          style={styles.headerImage}
        />
      }>
      
      <ThemedView style={styles.mainContainer}>
        <View style={styles.titleContainer}>
          <Text style={styles.userName}>Richelle</Text>
          <HelloWave />
        </View>

        <Text style={styles.motivationText}>
          "Siga sempre sorrindo!"
        </Text>

        <View style={styles.buttonContainer}>
          <Button 
            title="Receber um Abraço Virtual"
            color="#10B981"
           onPress={() => alert('Aqui está um abraço virtual para você! 🤗')}
          />
        </View>
        </ThemedView>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    padding: 20,
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  userName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#065F46',
  },
  motivationText: {
    fontSize: 18,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
 
  buttonContainer: {
    width: '100%',
    marginTop: 10,
  },
  headerImage: {
    height: '100%',
    width: '100%',
    position: 'absolute',
  },
});