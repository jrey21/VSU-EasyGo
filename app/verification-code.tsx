
import { supabase } from '@/lib/supabaseClient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TextInputKeyPressEvent, TouchableOpacity, View } from 'react-native';

export default function VerificationCode() {
    const CODE_LENGTH = 6;
    const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(''));
    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);
    const [timer, setTimer] = useState(60);
    // Timer countdown effect for resend button
    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer(t => t - 1);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [timer]);

    const router = useRouter();
    const params = useLocalSearchParams();
    const email = params.email as string | undefined;
    const inputRefs = useRef<(TextInput | null)[]>([]);

    // Function to resend verification code
    const handleResendVerification = async () => {
        setTimer(45); // Reset timer after resending
        if (!email) {
            Alert.alert('Error', 'No email address found.');
            return;
        }
        setResending(true);
        try {
            // Use Supabase to resend the verification code (magic link/OTP)
            const { error } = await supabase.auth.signInWithOtp({ email });
            if (error) {
                Alert.alert('Error', error.message);
            } else {
                Alert.alert('Verification Link Sent', `A new verification link has been sent to ${email}.`);
            }
        } catch (e) {
            Alert.alert('Error', 'Failed to resend verification code.');
        } finally {
            setResending(false);
        }
    };

    const handleCodeChange = (text: string, idx: number) => {
        if (/^\d?$/.test(text)) {
            const newCode = [...code];
            newCode[idx] = text;
            setCode(newCode);
            if (text && idx < CODE_LENGTH - 1) {
                const nextInput = inputRefs.current[idx + 1];
                if (nextInput) nextInput.focus();
            }
            if (!text && idx > 0) {
                const prevInput = inputRefs.current[idx - 1];
                if (prevInput) prevInput.focus();
            }
        }
    };

    const handleBackspace = (e: TextInputKeyPressEvent, idx: number) => {
        if (e.nativeEvent.key === 'Backspace' && !code[idx] && idx > 0) {
            const prevInput = inputRefs.current[idx - 1];
            if (prevInput) prevInput.focus();
        }
    };

    const handleVerify = async () => {
        if (code.some(c => c === '')) {
            Alert.alert('Invalid Code', `Please enter the ${CODE_LENGTH}-digit verification code.`);
            return;
        }
        setLoading(true);
        try {
            if (!email) {
                Alert.alert('Error', 'No email address found.');
                setLoading(false);
                return;
            }
            // Use Supabase to verify the code (OTP)
            const { error } = await supabase.auth.verifyOtp({
                email,
                token: code.join(''),
                type: 'email',
            });
            if (error) {
                Alert.alert('Error', error.message);
            } else {
                // Redirect to index tab on success
                router.replace('/');
            }
        } catch (e) {
            Alert.alert('Error', 'Failed to verify code.');
        } finally {
            setLoading(false);
        }
    };

    const formattedContact = email;

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View style={styles.headerRow}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={28} color="#fff" />
                </TouchableOpacity>
                <View style={styles.logoContainer}>
                    <Image
                        source={require('@/assets/images/vsu-easygo-logo.png')}
                        style={styles.logoVSUEasyGo}
                        resizeMode="contain"
                        accessibilityLabel="VSU EasyGo Logo"
                    />
                </View>
            </View>
            <View style={styles.centeredContent}>
                <Text style={styles.infoText}>
                    We sent a message with a code to
                </Text>
                <Text style={styles.contactText}>
                    {formattedContact}
                </Text>
                <View style={styles.codeInputRow}>
                    {code.map((digit, idx) => (
                        <TextInput
                            key={idx}
                            ref={(ref) => { inputRefs.current[idx] = ref; }}
                            style={styles.codeInput}
                            value={digit}
                            onChangeText={text => handleCodeChange(text.replace(/\D/g, ''), idx)}
                            onKeyPress={e => handleBackspace(e, idx)}
                            keyboardType="numeric"
                            maxLength={1}
                            autoFocus={idx === 0}
                            textAlign="center"
                            selectionColor="#fff"
                            placeholderTextColor="#fff"
                        />
                    ))}
                </View>
                {/* Show Verify button only if all code fields are filled */}
                {code.every(c => c !== '') && (
                    <TouchableOpacity style={styles.button} onPress={handleVerify} disabled={loading}>
                        <Text style={styles.buttonText}>{loading ? 'Verifying...' : 'Verify'}</Text>
                    </TouchableOpacity>
                )}
                {/* Timer and resend verification code */}
                {timer > 0 ? (
                    <View style={styles.timerContainer}>
                        <Text style={styles.timerText}>
                            You can resend the verification code in {timer} second{timer !== 1 ? 's' : ''}.
                        </Text>
                    </View>
                ) : (
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: '#52775f', marginTop: 16, borderWidth: 1, borderColor: '#fff' }]}
                        onPress={handleResendVerification}
                        disabled={resending}
                    >
                        <Text style={styles.buttonText}>{resending ? 'Resending...' : 'Resend verification code'}</Text>
                    </TouchableOpacity>
                )}
            </View>

        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#52775f',
        paddingHorizontal: 24,
        paddingTop: 0,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 36,
        marginBottom: 16,
        width: '100%',
    },
    backButton: {
        padding: 4,
        marginRight: 8,
    },
    logoContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoVSUEasyGo: {
        width: 120,
        height: 40,
        borderRadius: 2,
        marginRight: 29,
    },
    centeredContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        width: '100%',
        marginTop: 24,
    },
    infoText: {
        color: '#fff',
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 4,
    },
    contactText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 32,
    },
    codeInputRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 32,
        gap: 6,
    },
    codeInput: {
        width: 36,
        height: 54,
        borderBottomWidth: 2,
        borderColor: '#fff',
        color: '#fff',
        fontSize: 28,
        textAlign: 'center',
        marginHorizontal: 4,
        backgroundColor: 'transparent',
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
    timerContainer: {
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 16,
    },
    timerText: {
        color: '#b2c8bb',
        fontSize: 14,
        textAlign: 'center',
    },
});
