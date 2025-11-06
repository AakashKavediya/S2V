import { Image, StyleSheet, Text, View } from 'react-native';

const Profile = () => {
  const user = {
    firstname: 'Aakash',
    lastname: 'Kavediya',
    email: 'aakashkavediya@gmail.com',
    phoneno: '9619688218',
    avatar: 'https://i.pravatar.cc/150?img=47', // random profile photo
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.title}>
          {user.firstname} {user.lastname}
        </Text>
        <View style={styles.infoBox}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user.email}</Text>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>{user.phoneno}</Text>
        </View>
      </View>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e40000ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#0a0a0a',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#1a1a1a',
    width: '85%',
    alignItems: 'center',
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 16,
  },
  title: {
    color: 'whitesmoke',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 16,
  },
  infoBox: {
    width: '100%',
  },
  label: {
    color: 'rgba(245,245,245,0.6)',
    fontSize: 14,
  },
  value: {
    color: 'rgba(245,245,245,0.9)',
    fontSize: 16,
    marginBottom: 10,
  },
});
