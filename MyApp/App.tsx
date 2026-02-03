import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from 'react-native';

const DailyPhraseTrainer = () => {
  const [currentPhrase, setCurrentPhrase] = useState({
    phrase: 'Break the ice',
    meaning: 'To start a conversation',
  });

  const phrases = [
    { phrase: 'Break the ice', meaning: 'To start a conversation' },
    { phrase: 'Piece of cake', meaning: 'Something very easy' },
    { phrase: 'Hit the books', meaning: 'To study hard' },
    { phrase: 'Call it a day', meaning: 'To stop working' },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % phrases.length;
    setCurrentIndex(nextIndex);
    setCurrentPhrase(phrases[nextIndex]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4A7FB8" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Daily Phrase Trainer</Text>
      </View>

      {/* Main Content */}
      <ScrollView contentContainerStyle={styles.mainContent}>
        <Text style={styles.sectionTitle}>Phrase of the Day</Text>

        <View style={styles.phraseCard}>
          <Text style={styles.phraseText}>"{currentPhrase.phrase}"</Text>
          <Text style={styles.meaningText}>{currentPhrase.meaning}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Listen</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Save</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleNext}>
            <Text style={styles.actionButtonText}>Next Phrase</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={[styles.navText, styles.activeNavText]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navText}>Saved</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navText}>Quiz</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EEF5',
  },
  header: {
    backgroundColor: '#4A7FB8',
    paddingVertical: 15,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
  mainContent: {
    padding: 20,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 20,
  },
  phraseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    width: '100%',
    marginBottom: 30,
    alignItems: 'center',
  },
  phraseText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 10,
    textAlign: 'center',
  },
  meaningText: {
    fontSize: 16,
    color: '#5A6C7D',
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  actionButton: {
    backgroundColor: '#4A7FB8',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E6ED',
    paddingVertical: 10,
    justifyContent: 'space-around',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    color: '#7F8C8D',
    fontSize: 14,
  },
  activeNavText: {
    color: '#4A7FB8',
    fontWeight: '600',
  },
});

export default DailyPhraseTrainer;