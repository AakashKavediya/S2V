// app/(auth)/login.jsx
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

//Navigation
import { API_ENDPOINTS, getApiEndpoint } from '@/config/api';
import { useUser } from '@/context/UserContext';
import { router } from 'expo-router';


export default function Index() {
  const { setUser } = useUser();
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [show, setShow] = useState(false);

  const Login = async () => {
    const url = getApiEndpoint(API_ENDPOINTS.LOGIN);

    try {
      // Show loading state if needed
      console.log('Attempting login to:', url);
      
      const response = await fetch(url, {
        method: 'POST', 
        headers: {      
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          email: email, // Use the email from state
          password: pwd, // Use the password from state
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
   
      const data = await response.json();
      console.log('Server response:', data);
      
      if (data.success) {
        // Expect backend to return user info; adapt keys if different
        if (data.user) {
          setUser({
            id: data.user.id || data.user._id,
            firstname: data.user.firstname,
            lastname: data.user.lastname,
            phoneno: data.user.phoneno,
            email: data.user.email,
          });
        }
        // Navigate to wifi page after successful login
        console.log('✅ Login successful!');
        console.log('📍 Attempting navigation to wifi page...');
        
        // Navigate using absolute path (same pattern as signup.jsx uses)
        router.push('/(auth)/wifi');
        console.log('✅ Navigation command executed: router.push("/(auth)/wifi")');
      } else {
        // Handle login failure
        alert(data.message || 'Login failed. Please try again.');
      }
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = error.message || 'Login failed. Please check your connection and try again.';
      alert(errorMessage);
    }
    router.push('/(auth)/wifi');
  };

  const isDisabled = !email || !pwd;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Brand / Title */}
          <View style={styles.headerWrap}>
            <View style={styles.logoDot} />
            <Text style={styles.brand}>mutify</Text>
            <Text style={styles.subtitle}>Welcome back 👋</Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Sign in</Text>

            {/* Email */}
            <View style={styles.inputWrap}>
              <Text style={styles.label}>Email ID</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor="rgba(245,245,245,0.5)"
                autoCapitalize="none"
                keyboardType="email-address"
                textContentType="emailAddress"
                returnKeyType="next"
              />
            </View>

            {/* Password */}
            <View style={styles.inputWrap}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordRow}>
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  value={pwd}
                  onChangeText={setPwd}
                  placeholder="Enter your password"
                  placeholderTextColor="rgba(245,245,245,0.5)"
                  secureTextEntry={!show}
                  textContentType="password"
                  returnKeyType="done"
                />
                <Pressable onPress={() => setShow((s) => !s)} style={styles.showBtn}>
                  <Text style={styles.showText}>{show ? "Hide" : "Show"}</Text>
                </Pressable>
              </View>
            </View>

            {/* Sign-In Button */}
            <View style={styles.actions}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={[styles.primaryBtn, isDisabled && { opacity: 0.6 }]}
                disabled={isDisabled}
                onPress={Login}
              >
                <Text style={styles.primaryText}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don’t have an account? 
              <TouchableOpacity 
                onPress={() => router.push('/(auth)/signup')}
              >
              <Text style={styles.linkText}>Sign up</Text>
              </TouchableOpacity>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const BG = "#000000";
const INPUT = "#111111";
const BTN = "orange";
const TEXT = "whitesmoke";

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
  },
  container: {
    padding: 24,
    paddingTop: 48,
    flex: 1,
    justifyContent: 'center',
  },
  headerWrap: {
    alignItems: "center",
    marginBottom: 28,
  },
  logoDot: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: BTN,
    marginBottom: 12,
  },
  brand: {
    color: TEXT,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 1,
  },
  subtitle: {
    color: "rgba(245,245,245,0.7)",
    marginTop: 6,
    fontSize: 14,
  },
  card: {
    backgroundColor: "#0a0a0a",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1a1a1a",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 16 },
    elevation: 10,
  },
  cardTitle: {
    color: TEXT,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  inputWrap: {
    marginTop: 12,
  },
  label: {
    color: "rgba(245,245,245,0.7)",
    marginBottom: 8,
    fontSize: 13,
  },
  input: {
    backgroundColor: INPUT,
    color: TEXT,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "#1f1f1f",
  },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  showBtn: {
    backgroundColor: INPUT,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#1f1f1f",
    alignSelf: "stretch",
    justifyContent: "center",
  },
  showText: {
    color: "rgba(245,245,245,0.8)",
    fontWeight: "600",
  },
  actions: {
    marginTop: 20,
  },
  primaryBtn: {
    backgroundColor: BTN,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: BTN,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  primaryText: {
    color: BG,
    fontWeight: "800",
    fontSize: 16,
    letterSpacing: 0.3,
  },
  linkText: {
    color: TEXT,
    textDecorationLine: "underline",
  },
  footer: {
    alignItems: "center",
    marginTop: 28,
  },
  footerText: {
    color: "rgba(245,245,245,0.7)",
    display:'flex',
    width:200,
    textAlign:'center',
    
    // flexDirection:'row',
    
  },
});
