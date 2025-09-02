import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';

export default function App() {
  const [showCard, setShowCard] = useState(false);
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [course, setCourse] = useState('');
  const [age, setAge] = useState('');
  const [photo, setPhoto] = useState('');
  const [extra, setExtra] = useState('');

  const save = () => {
    if (!name || !number || !course || !age) {
      Alert.alert('Error', 'Fill required fields!');
      return;
    }
    setShowCard(true);
  };

  if (showCard) {
    return (
      <View style={{ flex: 1, backgroundColor: '#f0f0f0' }}>
        <View style={{ backgroundColor: '#4a90e2', padding: 40, alignItems: 'center' }}>
          <Text style={{ fontSize: 24, color: 'white', fontWeight: 'bold' }}>Student ID</Text>
          <TouchableOpacity onPress={() => setShowCard(false)}>
            <Text style={{ color: 'white', marginTop: 10 }}>← Back</Text>
          </TouchableOpacity>
        </View>

        <View style={{ padding: 20, alignItems: 'center' }}>
          <View style={{ 
            backgroundColor: '#6a5acd', 
            width: '100%', 
            borderRadius: 15, 
            padding: 20, 
            alignItems: 'center' 
          }}>
            <Text style={{ fontSize: 20, color: 'white', fontWeight: 'bold' }}>STUDENT ID</Text>
            <Text style={{ color: 'white', opacity: 0.8, marginBottom: 20 }}>MAST5112</Text>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
              {photo ? (
                <Image 
                  source={{ uri: photo }} 
                  style={{ width: 60, height: 60, borderRadius: 8, marginRight: 15 }} 
                />
              ) : (
                <View style={{ 
                  width: 60, 
                  height: 60, 
                  backgroundColor: 'rgba(255,255,255,0.3)', 
                  borderRadius: 8, 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  marginRight: 15
                }}>
                  <Text style={{ color: 'white', fontSize: 10 }}>No Photo</Text>
                </View>
              )}
              
              <View style={{ flex: 1 }}>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>Name: {name}</Text>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>ID: {number}</Text>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>Course: {course}</Text>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>Age: {age}</Text>
              </View>
            </View>
            
            {extra && (
              <Text style={{ color: 'white', fontSize: 12, textAlign: 'center' }}>{extra}</Text>
            )}
            
            <View style={{ borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.3)', paddingTop: 10, marginTop: 10 }}>
              <Text style={{ color: 'white', opacity: 0.8, fontSize: 12 }}>Valid Student ID</Text>
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f0f0f0' }}>
      <View style={{ backgroundColor: '#4a90e2', padding: 40, alignItems: 'center' }}>
        <Text style={{ fontSize: 28, color: 'white', fontWeight: 'bold' }}>Student ID App</Text>
        <Text style={{ fontSize: 16, color: 'white', opacity: 0.8 }}>MAST5112</Text>
      </View>

      <View style={{ padding: 20 }}>
        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: '#ddd', 
            borderRadius: 8, 
            padding: 12, 
            marginBottom: 15, 
            backgroundColor: 'white' 
          }}
          placeholder="Full Name *"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: '#ddd', 
            borderRadius: 8, 
            padding: 12, 
            marginBottom: 15, 
            backgroundColor: 'white' 
          }}
          placeholder="Student Number *"
          value={number}
          onChangeText={setNumber}
        />

        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: '#ddd', 
            borderRadius: 8, 
            padding: 12, 
            marginBottom: 15, 
            backgroundColor: 'white' 
          }}
          placeholder="Qualification *"
          value={course}
          onChangeText={setCourse}
        />

        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: '#ddd', 
            borderRadius: 8, 
            padding: 12, 
            marginBottom: 15, 
            backgroundColor: 'white' 
          }}
          placeholder="Age *"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />

        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: '#ddd', 
            borderRadius: 8, 
            padding: 12, 
            marginBottom: 15, 
            backgroundColor: 'white' 
          }}
          placeholder="Photo URL (optional)"
          value={photo}
          onChangeText={setPhoto}
        />

        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: '#ddd', 
            borderRadius: 8, 
            padding: 12, 
            marginBottom: 15, 
            backgroundColor: 'white',
            height: 80,
            textAlignVertical: 'top'
          }}
          placeholder="Additional info (bonus marks)"
          value={extra}
          onChangeText={setExtra}
          multiline
        />

        <TouchableOpacity 
          style={{ 
            backgroundColor: '#4a90e2', 
            padding: 15, 
            borderRadius: 8, 
            alignItems: 'center' 
          }} 
          onPress={save}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>
            Create ID Card
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}