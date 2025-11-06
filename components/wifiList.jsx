import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

//Navigation 
import {
  useNavigation
} from '@react-navigation/native';


const WifiList = () => {

    //Navigation
    const navigation = useNavigation();

    const connectWIfi = () => {
        navigation.navigate('(tabs)')
    }
  return (
    <View>
    <TouchableOpacity onPress={connectWIfi} >
      <Text style={styles.listText} >ESP : Mute Guy</Text>
    </TouchableOpacity>
    </View>
  )
}

export default WifiList

const styles = StyleSheet.create({
    listText:{
        color:"white",
        padding:15,
        backgroundColor:"#111111",
        borderRadius:15,
        fontSize:18,
        fontWeight:600,
        margin:5,
    },
})