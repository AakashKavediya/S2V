import { useUser } from '@/context/UserContext';
import { StyleSheet, Text, View } from 'react-native';

const Profile = () => {
  const { user } = useUser();
  return (
    <View style={styles.container}>
      {user ? (
        <View style={styles.card}>
          <Text style={styles.title}>Profile</Text>
          <Text style={styles.row}>Name: {user.firstname} {user.lastname}</Text>
          <Text style={styles.row}>Email: {user.email}</Text>
          <Text style={styles.row}>Phone: {user.phoneno}</Text>
        </View>
      ) : (
        <Text style={styles.placeholder}>Not logged in</Text>
      )}
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#000',
    alignItems:'center',
    justifyContent:'center'
  },
  card:{
    backgroundColor:'#0a0a0a',
    borderRadius:16,
    padding:20,
    borderWidth:1,
    borderColor:'#1a1a1a',
    width:'85%'
  },
  title:{
    color:'whitesmoke',
    fontSize:22,
    fontWeight:'800',
    marginBottom:12
  },
  row:{
    color:'rgba(245,245,245,0.85)',
    fontSize:16,
    marginBottom:8
  },
  placeholder:{
    color:'rgba(245,245,245,0.6)'
  }
})