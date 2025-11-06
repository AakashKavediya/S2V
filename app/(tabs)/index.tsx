import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const HomeScreen = () => {
  const [word, setWord] = useState('');
  const [color, setColor] = useState('#000000');
  useEffect(() => {
    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    const sequence = async () => {
      await delay(1000);
      setWord('Getting reading...');
      setColor('#000000');
      await delay(5000);
      setWord('Hello');
      setColor('#EF5350');
      await delay(3000);
      setWord('This');
      setColor('#42A5F5');
      await delay(3000);
      setWord('Is');
      setColor('#42A5F5');
      await delay(3000);
      setWord('My');
      setColor('#66BB6A');
      await delay(3000);
      setWord('Project')
      setColor('#FFA726');
      await delay(3000);
      setWord('Getting reading...');
      setColor('#111111');
    };
  
    sequence();
  }, []);
  
  return (
      <View style={[styles.container, { backgroundColor: color }]} >
        {/* <Text style={styles.text}>Getting reading...</Text> */}
        {
          word && <Text style={styles.text}>{word}</Text>
        }
      </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container:{
    display:'flex',
    flex:1,
    alignItems:'center',
    justifyContent:'center',
    
  },
  text:{
    // flex:1,
    display:'flex',
    alignItems:"center",
    justifyContent:'center',
    fontSize:42,
    color:'white',
    fontWeight:'900',

  },
})