import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, PixelRatio, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Alert } from 'react-native';

// Font scaling function for responsiveness
const scaleFont = (size: number) => {
  const scale = PixelRatio.getFontScale(); // Get the font scale factor based on device settings
  return size * scale;
};

const App = () => {
  const [password, setPassword] = useState('');
  const [isPassGenerated, setIsPassGenerated] = useState(false);

  // Checkbox state
  const [lowerCase, setLowerCase] = useState(true);
  const [upperCase, setUpperCase] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [symbols, setSymbols] = useState(false);

  // Password generation logic
  const handlePasswordGeneration = (passwordLength: number) => {
    let characterList = '';
    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const digitChars = '0123456789';
    const specialChars = '!@#$%^&*()_+';

    // Add character types based on checkbox states
    if (lowerCase) characterList += lowerCaseChars;
    if (upperCase) characterList += upperCaseChars;
    if (numbers) characterList += digitChars;
    if (symbols) characterList += specialChars;

    if (characterList === '') {
      alert('Please select at least one character type');
      return;
    }

    // Generate password
    let generatedPassword = '';
    for (let i = 0; i < passwordLength; i++) {
      const characterIndex = Math.floor(Math.random() * characterList.length);
      generatedPassword += characterList.charAt(characterIndex);
    }

    // Set generated password and change state
    setPassword(generatedPassword);
    setIsPassGenerated(true);
  };

  // Reset selections and password
  const resetSelections = () => {
    setLowerCase(true);
    setUpperCase(false);
    setNumbers(false);
    setSymbols(false);
    setPassword('');
    setIsPassGenerated(false);
  };

  // Validation schema for Yup
  const validationSchema = Yup.object({
    passwordLength: Yup.number()
      .min(4, 'Password length should be at least 4 characters')
      .max(16, 'Password length should be no more than 16 characters')
      .required('Password length is required')
  });

  return (
    <SafeAreaView style={styles.appContainer}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Password Generator</Text>

          {/* Formik form */}
          <Formik
            initialValues={{ passwordLength: '8' }}
            validationSchema={validationSchema}
            onSubmit={values => {
              handlePasswordGeneration(Number(values.passwordLength));
            }}
          >
            {({ values, errors, touched, handleChange, handleSubmit }) => (
              <>
                <View style={styles.inputColumn}>
                  <Text style={styles.heading}>Password Length</Text>
                  <TextInput
                    style={styles.inputStyle}
                    value={values.passwordLength}
                    onChangeText={handleChange('passwordLength')}
                    placeholder="Ex. 8"
                    keyboardType="numeric"
                  />
                  {touched.passwordLength && errors.passwordLength && (
                    <Text style={styles.errorText}>{errors.passwordLength}</Text>
                  )}
                </View>


                {/* Checkbox for lowercase */}
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include lowercase</Text>
                  <BouncyCheckbox
                    isChecked={lowerCase}
                    onPress={() => setLowerCase(!lowerCase)}
                    fillColor="#29AB87"
                    style={styles.checkboxStyle}
                  />
                </View>

                {/* Checkbox for uppercase */}
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Uppercase letters</Text>
                  <BouncyCheckbox
                    isChecked={upperCase}
                    onPress={() => setUpperCase(!upperCase)}
                    fillColor="#FED85D"
                    style={styles.checkboxStyle}
                  />
                </View>

                {/* Checkbox for numbers */}
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Numbers</Text>
                  <BouncyCheckbox
                    isChecked={numbers}
                    onPress={() => setNumbers(!numbers)}
                    fillColor="#C9A0DC"
                    style={styles.checkboxStyle}
                  />
                </View>

                {/* Checkbox for symbols */}
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Symbols</Text>
                  <BouncyCheckbox
                    isChecked={symbols}
                    onPress={() => setSymbols(!symbols)}
                    fillColor="#FC80A5"
                    style={styles.checkboxStyle}
                  />
                </View>

                {/* Buttons */}
                <View style={styles.formActions}>
                  <TouchableOpacity style={styles.primaryBtn} onPress={handleSubmit}>
                    <Text style={styles.primaryBtnTxt}>Generate Password</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.secondaryBtn} onPress={resetSelections}>
                    <Text style={styles.secondaryBtnTxt}>Reset</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </Formik>

          {/* Generated Password Display */}
          {isPassGenerated ? (
            <View style={[styles.card, styles.cardElevated]}>
              <Text style={styles.subTitle}>Generated Password:</Text>
              <Text style={styles.generatedPassword}>{password}</Text>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Styling
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a', // Dark background color
  },
  scrollContainer: {
    paddingBottom: 20, // Add space at the bottom to avoid cutoff
    paddingHorizontal: 16, // Horizontal padding for better layout on all devices
  },
  formContainer: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: scaleFont(32),
    fontWeight: '600',
    marginBottom: 15,
    color: '#fff', // Title text color
  },
  inputWrapper: {
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: {
    fontSize: scaleFont(16),
    color: '#fff', // Text color for headings
  },
  inputStyle: {
    width: '60%',
    padding: 10,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#3e3e3e', // Border color for the input fields
    color: '#fff',
    backgroundColor: '#333',
  },
  checkboxStyle: {
    marginLeft: 10,
  },
  formActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  primaryBtn: {
    width: '48%',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#5DA3FA',
  },
  primaryBtnTxt: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: '700',
  },
  secondaryBtn: {
    width: '48%',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#CAD5E2',
  },
  secondaryBtnTxt: {
    textAlign: 'center',
    color: '#fff',
  },
  card: {
    padding: 12,
    borderRadius: 6,
    marginTop: 20,
    backgroundColor: '#ffffff',
  },
  cardElevated: {
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  subTitle: {
    fontSize: scaleFont(18),
    fontWeight: '600',
    color: '#333',
  },
  generatedPassword: {
    fontSize: scaleFont(22),
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
    marginTop: 10,
  },
  errorText: {
    color: '#ff0d10',
    fontSize: 12,
    marginTop: 5,
  },
  inputColumn: {
    marginBottom: 20,
    flexDirection: 'column',
    alignItems: 'flex-start',
  },

});

export default App;
function alert(message: string) {
  Alert.alert('Alert', message);
}

