
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';



export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    // Simple email validation
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleLogin = async () => {
        if (!isValidEmail) {
            Alert.alert('Invalid Email', 'Please enter a valid email address.');
            return;
        }
        setLoading(true);
        try {
            // Send magic link using Supabase
            const { error } = await supabase.auth.signInWithOtp({
                email,
            });
            if (error) {
                Alert.alert('Error', error.message);
                setLoading(false);
                return;
            }
            // Redirect to verification-code page (or show a message)
            router.push(`/verification-code?email=${encodeURIComponent(email)}` as any);
        } catch (e) {
            Alert.alert('Error', 'Failed to send verification code.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View style={{ width: '100%', alignItems: 'center', marginTop: 40 }}>
                <Image
                    source={require('@/assets/images/vsu-easygo-logo.png')}
                    style={styles.logo}
                    resizeMode="contain"
                    accessibilityLabel="VSU EasyGo Logo"
                />
                <Text style={{ color: '#fff', fontSize: 14, fontWeight: 'bold', marginVertical: 16, marginBottom: 20 }}>
                    Login using your email address
                </Text>
                <View style={{ width: '100%', maxWidth: 340, marginBottom: 20 }}>
                    <TextInput
                        style={[styles.input, { paddingRight: 40 }]}
                        placeholder="Enter your email address"
                        placeholderTextColor="#c3d1c8"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        value={email}
                        onChangeText={text => setEmail(text)}
                        autoFocus
                    />
                    {email.length > 0 && (
                        <TouchableOpacity
                            onPress={() => setEmail('')}
                            style={styles.clearButton}
                            accessibilityLabel="Clear input"
                        >
                            <Text style={styles.clearButtonText}>×</Text>
                        </TouchableOpacity>
                    )}
                </View>
                {isValidEmail && (
                    <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                        <Text style={styles.buttonText}>{loading ? 'Sending...' : 'Continue'}</Text>
                    </TouchableOpacity>
                )}
            </View>
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }} style={{ width: '100%' }}>
                {/* Footer Terms and Conditions */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        By continuing, you agree to our <Text style={styles.link}>Terms and Conditions</Text>.
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#52775f',
        paddingHorizontal: 24,
    },
    fileContentsContainer: {
        width: '100%',
        maxWidth: 340,
        backgroundColor: 'rgba(255,255,255,0.10)',
        borderRadius: 8,
        padding: 10,
        marginBottom: 20,
    },
    fileContentsText: {
        color: '#e0e0e0',
        fontSize: 12,
        fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    },
    logo: {
        width: 200,
        height: 120,
        marginBottom: 0,
    },
    input: {
        width: '100%',
        maxWidth: 340,
        height: 50,
        borderColor: '#b2c8bb',
        borderWidth: 1.5,
        borderRadius: 20,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#fff',
        backgroundColor: 'rgba(255,255,255,0.08)',
        letterSpacing: 0.5,
    },
    clearButton: {
        position: 'absolute',
        right: 10,
        top: 0,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        width: 36,
        zIndex: 1,
    },
    clearButtonText: {
        color: '#b2c8bb',
        fontSize: 24,
        fontWeight: 'bold',
        lineHeight: 50,
    },
    button: {
        width: '100%',
        marginTop: 10,
        maxWidth: 340,
        height: 50,
        backgroundColor: '#3e5e4a',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    footer: {
        marginTop: 40,
        marginBottom: 16,
        alignItems: 'center',
    },
    footerText: {
        color: '#b2c8bb',
        fontSize: 13,
        textAlign: 'center',
    },
    link: {
        textDecorationLine: 'underline',
        color: '#fff',
        fontWeight: 'bold',
    },
});
