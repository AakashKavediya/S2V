import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import WifiList from '../../components/wifiList';
const Wifi = () => {
  const [showList, setShowList] = useState(false);
  
  useEffect(() => {
    const t = setTimeout(() => {
      setShowList(true);
    }, 5000);
    return () => clearTimeout(t);
  }, []);
  return (
    
    <View style={styles.container} >
        
      <View>
        <Text style={styles.header} >Scanning Wifi</Text>
      </View>
      {
        showList && <WifiList />
      } 
      {/* <TouchableOpacity style={styles.footerButton} >
        <Text style={styles.footerButtonText} >
            Refresh
        </Text>
      </TouchableOpacity> */}
    </View>
  )
}

export default Wifi

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#000000'
    },
    header:{
        color:'#ffffff',
        padding:12,
        backgroundColor:'orange',
        marginTop:30,
        fontSize:26,
        fontWeight:'900',
        paddingHorizontal:20,
    },
    footerButton:{
        position:'absolute',
        bottom:0,
        textAlign:'center',
        width:'100%',
        padding:10,
        backgroundColor:'orange',


    },
    footerButtonText:{
        color:'white',
        fontSize:22,
        textAlign:'center',

    },
})

// import { useState } from 'react';
// import { Alert, Button, FlatList, PermissionsAndroid, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import WifiManager from 'react-native-wifi-reborn';

// async function requestLocationPermissionAndroid() {
//   try {
//     const granted = await PermissionsAndroid.request(
//       PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//       {
//         title: 'Location permission is required for WiFi scanning',
//         message: 'We need location permission to discover nearby Wi-Fi networks',
//         buttonPositive: 'OK',
//       }
//     );
//     return granted === PermissionsAndroid.RESULTS.GRANTED;
//   } catch (err) {
//     console.warn(err);
//     return false;
//   }
// }

// export default function WifiScanner() {
//   const [networks, setNetworks] = useState([]);
//   const [scanning, setScanning] = useState(false);
//   const [selectedSsid, setSelectedSsid] = useState(null);
//   const [password, setPassword] = useState('');
//   const [connecting, setConnecting] = useState(false);

//   const scan = async () => {
//     if (Platform.OS !== 'android') {
//       Alert.alert('Not supported', 'Wi‑Fi scanning is only available on Android.');
//       return;
//     }

//     const ok = await requestLocationPermissionAndroid();
//     if (!ok) {
//       Alert.alert('Permission required', 'Location permission is required to scan for Wi‑Fi networks.');
//       return;
//     }

//     try {
//       setScanning(true);
//       // reScanAndLoadWifiList triggers a scan then returns results (Android)
//       if (!WifiManager || typeof WifiManager.reScanAndLoadWifiList !== 'function') {
//         throw new Error('Wi‑Fi API unavailable. Run on Android device/emulator.');
//       }
//       const wifiList = await WifiManager.reScanAndLoadWifiList(); 
//       // wifiList is a JSON string or array depending on platform/implementation; parse if needed
//       let parsed = wifiList;
//       if (typeof wifiList === 'string') parsed = JSON.parse(wifiList);
//       // parsed is an array of networks (each object has SSID, BSSID, capabilities, frequency, level, etc.)
//       setNetworks(parsed);
//     } catch (err) {
//       console.warn('Scan error', err);
//       Alert.alert('Scan failed', String(err));
//     } finally {
//       setScanning(false);
//     }
//   };

//   const connect = async (ssid, capabilities) => {
//     if (Platform.OS !== 'android') {
//       Alert.alert('Not supported', 'Programmatic Wi‑Fi connection is only supported on Android here.');
//       return;
//     }
//     try {
//       setConnecting(true);
//       const caps = (capabilities || '').toUpperCase();
//       const isOpen = caps && !caps.includes('WPA') && !caps.includes('WEP');
//       if (!WifiManager) throw new Error('Wi‑Fi API unavailable.');
//       if (isOpen) {
//         if (typeof WifiManager.connectToSSID !== 'function') throw new Error('connectToSSID not available');
//         await WifiManager.connectToSSID(ssid);
//       } else {
//         if (typeof WifiManager.connectToProtectedSSID !== 'function') throw new Error('connectToProtectedSSID not available');
//         await WifiManager.connectToProtectedSSID(ssid, password || '', false);
//       }
//       Alert.alert('Connected', `Connected to ${ssid}`);
//       setSelectedSsid(null);
//       setPassword('');
//     } catch (err) {
//       console.warn('connect error', err);
//       Alert.alert('Connect failed', String(err));
//     } finally {
//       setConnecting(false);
//     }
//   };

//   const renderItem = ({ item }) => {
//     const ssid = item.SSID ?? item.ssid ?? item.SSID_STR ?? '';
//     const level = item.level ?? item.signalLevel ?? item.level;
//     const capabilities = item.capabilities ?? item.capability ?? '';
//     return (
//       <TouchableOpacity onPress={() => { setSelectedSsid(ssid); setPassword(''); }} style={{ padding: 12, borderBottomWidth: 1 }}>
//         <Text style={{ fontWeight: '600' }}>{ssid || '<hidden SSID>'}</Text>
//         <Text>Signal: {level}</Text>
//         <Text>{capabilities}</Text>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <Button title={scanning ? 'Scanning…' : 'Scan Wi-Fi'} onPress={scan} disabled={scanning} />
//       <View style={{ height: 12 }} />
//       <FlatList
//         data={networks}
//         keyExtractor={(item, idx) => (item.BSSID ?? item.bssid ?? String(idx))}
//         renderItem={renderItem}
//         ListEmptyComponent={<Text>No networks found yet.</Text>}
//       />
//       {selectedSsid ? (
//         <View style={{ position: 'absolute', left: 16, right: 16, bottom: 16, backgroundColor: 'white', borderRadius: 12, padding: 16, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 10, elevation: 6 }}>
//           <Text style={{ fontWeight: '700', marginBottom: 8 }}>Connect to {selectedSsid}</Text>
//           <TextInput
//             value={password}
//             onChangeText={setPassword}
//             placeholder="Password (leave empty for open network)"
//             secureTextEntry
//             style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 12 }}
//           />
//           <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12 }}>
//             <TouchableOpacity disabled={connecting} onPress={() => { setSelectedSsid(null); setPassword(''); }}>
//               <Text style={{ color: '#666', padding: 10 }}>Cancel</Text>
//             </TouchableOpacity>
//             <TouchableOpacity disabled={connecting} onPress={() => {
//               const net = networks.find(n => (n.SSID ?? n.ssid ?? n.SSID_STR) === selectedSsid);
//               const caps = net ? (net.capabilities ?? net.capability ?? '') : '';
//               connect(selectedSsid, caps);
//             }}>
//               <Text style={{ color: 'orange', fontWeight: '700', padding: 10 }}>{connecting ? 'Connecting…' : 'Connect'}</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       ) : null}
//     </View>
//   );
// }


// const styles = StyleSheet.create({
//     container:{
//         flex:1,
//         backgroundColor:'#123456',
//         padding:30,
//     },
//     header:{
//         color:'#ffffff',
//         padding:12,
//         backgroundColor:'orange',
//         marginTop:30,
//         fontSize:26,
//         fontWeight:900,
//         paddingHorizontal:20,
//     },
//     footerButton:{
//         position:'absolute',
//         bottom:0,
//         textAlign:'center',
//         width:'100%',
//         padding:10,
//         backgroundColor:'orange',


//     },
//     footerButtonText:{
//         color:'white',
//         fontSize:22,
//         textAlign:'center',

//     },
// })
