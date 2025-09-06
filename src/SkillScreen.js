import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';

const { width } = Dimensions.get('window');

const SkillScreen = ({ navigation }) => {
  // Technical skills with proficiency levels
  const technicalSkills = [
    { name: 'React Native', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'TypeScript', level: 80 },
    { name: 'Redux', level: 75 },
    { name: 'Firebase', level: 70 },
    { name: 'Node.js', level: 65 },
  ];

  // UI/UX Design skills
  const designSkills = [
    { name: 'UI Design', level: 85 },
    { name: 'UX Research', level: 75 },
    { name: 'Prototyping', level: 80 },
    { name: 'Figma', level: 90 },
    { name: 'Adobe XD', level: 70 },
  ];

  // Tools and technologies
  const tools = [
    'Git', 'VS Code', 'Android Studio', 'Xcode',
    'Postman', 'JIRA', 'Figma', 'Firebase Console',
    'Heroku', 'AWS', 'Docker', 'Jest'
  ];

  // Soft skills
  const softSkills = [
    'Problem Solving', 'Team Collaboration', 'Project Management',
    'Critical Thinking', 'Communication', 'Adaptability',
    'Time Management', 'Attention to Detail'
  ];

  // Certifications
  const certifications = [
    'React Native Certification',
    'Google UX Design Certificate',
    'AWS Certified Developer',
    'Scrum Master Certification'
  ];

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2', '#f093fb']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <AntDesign name="arrowleft" color="#ffffff" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Skills</Text>
        </View>

        {/* Technical Skills Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Technical Skills</Text>
          <View style={styles.skillsContainer}>
            {technicalSkills.map((skill, index) => (
              <View key={index} style={styles.skillItem}>
                <View style={styles.skillHeader}>
                  <Text style={styles.skillName}>{skill.name}</Text>
                  <Text style={styles.skillLevel}>{skill.level}%</Text>
                </View>
                <View style={styles.progressBarContainer}>
                  <View
                    style={[styles.progressBar, { width: `${skill.level}%` }]}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* UI/UX Design Skills */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>UI/UX Design Skills</Text>
          <View style={styles.skillsContainer}>
            {designSkills.map((skill, index) => (
              <View key={index} style={styles.skillItem}>
                <View style={styles.skillHeader}>
                  <Text style={styles.skillName}>{skill.name}</Text>
                  <Text style={styles.skillLevel}>{skill.level}%</Text>
                </View>
                <View style={styles.progressBarContainer}>
                  <View
                    style={[styles.progressBar, { width: `${skill.level}%` }]}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Tools & Technologies */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tools & Technologies</Text>
          <View style={styles.toolsContainer}>
            {tools.map((tool, index) => (
              <View key={index} style={styles.toolBadge}>
                <Text style={styles.toolText}>{tool}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Soft Skills */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Soft Skills</Text>
          <View style={styles.softSkillsContainer}>
            {softSkills.map((skill, index) => (
              <View key={index} style={styles.softSkillItem}>
                <View style={styles.softSkillIcon}>
                  <Text style={styles.softSkillIconText}>✓</Text>
                </View>
                <Text style={styles.softSkillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Certifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Certifications</Text>
          <View style={styles.certificationsContainer}>
            {certifications.map((cert, index) => (
              <View key={index} style={styles.certificationItem}>
                <View style={styles.certificationIcon}>
                  <Text style={styles.certificationIconText}>🏆</Text>
                </View>
                <Text style={styles.certificationText}>{cert}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  backButtonText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  skillsContainer: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  skillItem: {
    marginBottom: 20,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  skillName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  skillLevel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 4,
  },
  toolsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  toolBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    margin: 5,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  toolText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  softSkillsContainer: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  softSkillItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  softSkillIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  softSkillIconText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  softSkillText: {
    fontSize: 16,
    color: '#fff',
  },
  certificationsContainer: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  certificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  certificationIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  certificationIconText: {
    fontSize: 18,
  },
  certificationText: {
    fontSize: 16,
    color: '#fff',
    flex: 1,
  },
});

export default SkillScreen;