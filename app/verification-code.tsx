
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function VerificationCode() {
    const [code, setCode] = useState('');
    const router = useRouter();
    const params = useLocalSearchParams();
    const phone = params.phone as string | undefined;

    const handleVerify = () => {
        // Add verification logic here
        // For now, just navigate to the next page or show a message
        alert('Verification code submitted: ' + code);
        // router.push('/next-page');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Enter Verification Code</Text>
            {phone && (
                <Text style={{ marginBottom: 12, color: '#888' }}>Sent to: {phone}</Text>
            )}
            <TextInput
                style={styles.input}
                placeholder="Verification Code"
                value={code}
                onChangeText={setCode}
                keyboardType="numeric"
                maxLength={6}
            />
            <Button title="Verify" onPress={handleVerify} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 24,
    },
    input: {
        width: '80%',
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 18,
        marginBottom: 16,
    },
});
