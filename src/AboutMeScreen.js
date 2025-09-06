import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';

const AboutMeScreen = ({ navigation }) => {
  return (
    <LinearGradient
      colors={['#667eea', '#764ba2', '#f093fb']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header with back button */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <AntDesign name="arrowleft" color="#ffffff" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>About Me</Text>
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image
            source={require('../assets/image.png')} 
            style={styles.profileImage}
          />
          <Text style={styles.name}>Mudabir Kowsar Khanday</Text>
          <Text style={styles.title}>Mobile Developer & UI/UX Designer</Text>
        </View>

        {/* Bio Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>My Story</Text>
          <Text style={styles.cardText}>
            I'm a passionate mobile developer with a keen eye for design and a love for creating intuitive user experiences. With over 3 years of experience in React Native development, I specialize in building cross-platform mobile applications that are both functional and visually appealing.
          </Text>
          <Text style={styles.cardText}>
            My journey in tech began with a curiosity about how apps work, which led me to pursue a degree in Computer Science. Since then, I've worked with startups and established companies to bring their mobile visions to life.
          </Text>
        </View>

        {/* Education Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Education</Text>
          <View style={styles.educationItem}>
            <Text style={styles.educationDegree}>Bachelor of Science in Computer Science</Text>
            <Text style={styles.educationSchool}>University of Technology</Text>
            <Text style={styles.educationYear}>2016 - 2020</Text>
          </View>
          <View style={styles.educationItem}>
            <Text style={styles.educationDegree}>Mobile App Development Certification</Text>
            <Text style={styles.educationSchool}>Tech Academy</Text>
            <Text style={styles.educationYear}>2021</Text>
          </View>
        </View>

        {/* Experience Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Experience</Text>
          <View style={styles.experienceItem}>
            <Text style={styles.experienceRole}>Senior Mobile Developer</Text>
            <Text style={styles.experienceCompany}>Tech Innovations Inc.</Text>
            <Text style={styles.experiencePeriod}>2021 - Present</Text>
            <Text style={styles.experienceDescription}>
              Lead development of cross-platform mobile applications using React Native. Mentored junior developers and implemented best practices for code quality and performance.
            </Text>
          </View>
          <View style={styles.experienceItem}>
            <Text style={styles.experienceRole}>Mobile App Developer</Text>
            <Text style={styles.experienceCompany}>Digital Solutions Ltd.</Text>
            <Text style={styles.experiencePeriod}>2020 - 2021</Text>
            <Text style={styles.experienceDescription}>
              Developed and maintained multiple React Native applications for clients in various industries. Collaborated with UI/UX designers to implement pixel-perfect designs.
            </Text>
          </View>
        </View>

        {/* Skills Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Technical Skills</Text>
          <View style={styles.skillsContainer}>
            {[
              'React Native', 'JavaScript', 'TypeScript', 'Redux',
              'Firebase', 'Node.js', 'UI/UX Design', 'Figma',
              'REST APIs', 'Git', 'CI/CD', 'Agile Methodologies'
            ].map((skill, index) => (
              <View key={index} style={styles.skillBadge}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Interests Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Beyond Coding</Text>
          <Text style={styles.cardText}>
            When I'm not crafting mobile experiences, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through tech blogs and community meetups.
          </Text>
          <Text style={styles.cardText}>
            I'm also passionate about photography, hiking, and experimenting with new recipes in the kitchen. I believe that diverse interests fuel creativity and bring fresh perspectives to my work.
          </Text>
        </View>

        {/* Contact Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Let's Connect</Text>
          <Text style={styles.cardText}>
            I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!
          </Text>
          <View style={styles.contactContainer}>
            <TouchableOpacity
              style={styles.contactButton}
              onPress={() => Linking.openURL('mailto:mudabirkhanday@gmail.com')}
            >
              <Text style={styles.contactButtonText}>Email Me</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.contactButton}
              onPress={() => Linking.openURL('https://www.linkedin.com/in/mudabir-kowsar-34783a256/')}
            >
              <Text style={styles.contactButtonText}>LinkedIn</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.contactButton}
              onPress={() => Linking.openURL('https://github.com/mudabirkowsar')}
            >
              <Text style={styles.contactButtonText}>GitHub</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 30,
    flex: 1,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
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
  profileSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: '#fff',
    marginBottom: 15,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    fontWeight: '500',
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  cardText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 10,
  },
  educationItem: {
    marginBottom: 15,
  },
  educationDegree: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 5,
  },
  educationSchool: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 3,
  },
  educationYear: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  experienceItem: {
    marginBottom: 20,
  },
  experienceRole: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 5,
  },
  experienceCompany: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 3,
  },
  experiencePeriod: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 8,
  },
  experienceDescription: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 24,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  skillBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    margin: 5,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  skillText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  contactContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  contactButton: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default AboutMeScreen;