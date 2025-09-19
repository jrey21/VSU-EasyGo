
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';

export default function WelcomeScreen() {
    const router = useRouter();
    useEffect(() => {
        const timer = setTimeout(() => {
            router.replace('/login');
        }, 3000);
        return () => clearTimeout(timer);
    }, [router]);
    return (
        <View style={styles.container}>
            <Image
                source={require('@/assets/images/vsu-easygo-logo.png')}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel="VSU EasyGo Logo"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#52775f',
    },
    logo: {
        width: 290,
        height: 270,
        marginBottom: 32,
    },
    title: {
        textAlign: 'center',
    },
});
