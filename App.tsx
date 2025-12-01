import React, { useState } from 'react';
import { 
  SafeAreaView, 
  View, 
  Text, 
  TextInput, 
  Pressable, 
  StyleSheet,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

export default function App() {
  const [name, setName] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [hasError, setHasError] = useState<boolean>(false);
  const MAX_LENGTH = 20;

  const handleGreet = async () => {
    // Vibración leve al pulsar el botón
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    if (name.trim().length === 0) {
      setMessage('Por favor, introduce tu nombre');
      setHasError(true);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } else {
      setMessage(`👋 ¡Hola, ${name.trim()}!`);
      setHasError(false);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleNameChange = (text: string) => {
    setName(text);
    // Limpiar error cuando el usuario empiece a escribir
    if (hasError && text.trim().length > 0) {
      setHasError(false);
      setMessage('');
    }
  };

  // Deshabilitar botón cuando esté vacío
  const isButtonDisabled = name.trim().length === 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        {/* Header con LinearGradient */}
        <LinearGradient
          colors={['#FF6B6B', '#FF8E53', '#FFA07A']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          {/* Emoji como icono */}
          <Text style={styles.headerIcon}>👤</Text>
          <Text style={styles.title}>Saludador Expo</Text>
        </LinearGradient>

        <View style={styles.content}>
          {/* Sección de input */}
          <View style={styles.inputSection}>
            <Text style={styles.label}>¿Cómo te llamas?</Text>
            <TextInput
              style={[
                styles.input,
                // Estilos condicionales para errores
                hasError && styles.inputError
              ]}
              placeholder="Escribe tu nombre aquí"
              placeholderTextColor="#9CA3AF"
              value={name}
              onChangeText={handleNameChange}
              maxLength={MAX_LENGTH}
              autoCapitalize="words"
              autoCorrect={false}
            />
            
            {/* Contador de caracteres */}
            <Text style={styles.counter}>
              {name.length} / {MAX_LENGTH}
            </Text>
          </View>

          {/* Botón de saludar */}
          <Pressable
            style={[
              styles.button,
              // Botón deshabilitado visualmente
              isButtonDisabled && styles.buttonDisabled
            ]}
            onPress={handleGreet}
            disabled={isButtonDisabled}
          >
            <Text style={styles.buttonIcon}>👋</Text>
            <Text style={[
              styles.buttonText,
              isButtonDisabled && styles.buttonTextDisabled
            ]}>
              Saludar
            </Text>
          </Pressable>

          {/* Mensaje de saludo o error */}
          {message.length > 0 && (
            <View style={[
              styles.messageContainer,
              // Estilos de error
              hasError && styles.messageContainerError
            ]}>
              <Text style={styles.messageIcon}>
                {hasError ? "⚠️" : "✅"}
              </Text>
              <Text style={[
                styles.message,
                hasError && styles.messageError
              ]}>
                {message}
              </Text>
            </View>
          )}

          {/* Información adicional */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Escribe tu nombre y presiona el botón para recibir un saludo personalizado
            </Text>
          </View>
        </View>

        <StatusBar style="light" />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF5F5',
  },
  container: {
    flex: 1,
  },
  header: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerIcon: {
    fontSize: 32,
    marginRight: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginLeft: 12,
    letterSpacing: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 32,
  },
  inputSection: {
    marginBottom: 24,
  },
  label: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#FFB4B4',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 17,
    color: '#2D3748',
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inputError: {
    borderColor: '#E53E3E',
    backgroundColor: '#FFF5F5',
  },
  counter: {
    fontSize: 13,
    color: '#FF8E53',
    textAlign: 'right',
    marginTop: 8,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 18,
    paddingHorizontal: 28,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonDisabled: {
    backgroundColor: '#E2E8F0',
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  buttonTextDisabled: {
    color: '#A0AEC0',
  },
  messageContainer: {
    marginTop: 24,
    backgroundColor: '#FFF4E6',
    borderLeftWidth: 5,
    borderLeftColor: '#FF8E53',
    borderRadius: 12,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  messageContainerError: {
    backgroundColor: '#FFF5F5',
    borderLeftColor: '#E53E3E',
  },
  messageIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  message: {
    fontSize: 18,
    color: '#C05621',
    fontWeight: '700',
    flex: 1,
    letterSpacing: 0.3,
  },
  messageError: {
    color: '#C53030',
  },
  footer: {
    marginTop: 32,
    padding: 18,
    backgroundColor: '#FFFAF0',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FEEBC8',
  },
  footerText: {
    fontSize: 14,
    color: '#744210',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '500',
  },
});