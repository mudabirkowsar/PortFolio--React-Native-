import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

const HomePage = ({ navigation }) => {
  return (
    <LinearGradient
      colors={['#667eea', '#764ba2', '#f093fb']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.imageContainer}>
            <Image
              source={require('../assets/image.png')} // Add your profile image
              style={styles.profileImage}
            />
            <View style={styles.imageBorder} />
          </View>
          <Text style={styles.name}>Mudabir Kowsar Khanday</Text>
          <Text style={styles.title}>Full Stack Developer</Text>
          <Text style={styles.subtitle}>Mobile & Web Development Specialist</Text>
        </View>

        {/* Bio Section */}
        <View style={styles.bioCard}>
          <Text style={styles.bioText}>
            Crafting elegant digital experiences across platforms. Specialized in React Native for mobile applications and MERN stack for web solutions. Passionate about clean code, intuitive design, and building scalable applications.
          </Text>
        </View>

        {/* Expertise Section */}
        <View style={styles.expertiseContainer}>
          <Text style={styles.sectionTitle}>Areas of Expertise</Text>
          <View style={styles.expertiseGrid}>
            <View style={styles.expertiseItem}>
              <Text style={styles.expertiseIcon}>📱</Text>
              <Text style={styles.expertiseTitle}>Mobile Apps</Text>
              <Text style={styles.expertiseDesc}>React Native, iOS, Android</Text>
            </View>
            <View style={styles.expertiseItem}>
              <Text style={styles.expertiseIcon}>🌐</Text>
              <Text style={styles.expertiseTitle}>Web Apps</Text>
              <Text style={styles.expertiseDesc}>MERN Stack, React, Node.js</Text>
            </View>
            <View style={styles.expertiseItem}>
              <Text style={styles.expertiseIcon}>🎨</Text>
              <Text style={styles.expertiseTitle}>UI/UX Design</Text>
              <Text style={styles.expertiseDesc}>Figma, Adobe XD, Prototyping</Text>
            </View>
            <View style={styles.expertiseItem}>
              <Text style={styles.expertiseIcon}>☁️</Text>
              <Text style={styles.expertiseTitle}>Cloud & DB</Text>
              <Text style={styles.expertiseDesc}>AWS, Firebase, MongoDB</Text>
            </View>
          </View>
        </View>

        {/* Tech Stack Section */}
        <View style={styles.techStackContainer}>
          <Text style={styles.sectionTitle}>Tech Stack</Text>
          <View style={styles.stackCategories}>
            <View style={styles.stackCategory}>
              <Text style={styles.stackCategoryTitle}>Frontend</Text>
              <View style={styles.stackList}>
                {['React', 'React Native', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Redux', 'Next.js'].map((tech, index) => (
                  <View key={index} style={styles.stackBadge}>
                    <Text style={styles.stackText}>{tech}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.stackCategory}>
              <Text style={styles.stackCategoryTitle}>Backend</Text>
              <View style={styles.stackList}>
                {['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Firebase', 'REST APIs', 'GraphQL', 'JWT'].map((tech, index) => (
                  <View key={index} style={styles.stackBadge}>
                    <Text style={styles.stackText}>{tech}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.stackCategory}>
              <Text style={styles.stackCategoryTitle}>Tools & Others</Text>
              <View style={styles.stackList}>
                {['Git', 'Docker', 'AWS', 'Figma', 'Jest', 'CI/CD', 'Agile', 'Webpack'].map((tech, index) => (
                  <View key={index} style={styles.stackBadge}>
                    <Text style={styles.stackText}>{tech}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('ProjectScreen')}
          >
            <Text style={styles.buttonText}>View Projects</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.outlinedButton]}
            onPress={() => navigation.navigate('ContactMe')}
          >
            <Text style={[styles.buttonText, styles.outlinedButtonText]}>Contact Me</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>20+</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>4+</Text>
            <Text style={styles.statLabel}>Years Exp.</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>15+</Text>
            <Text style={styles.statLabel}>Happy Clients</Text>
          </View>
        </View>

        {/* Recent Work Preview */}
        <View style={styles.recentWorkContainer}>
          <Text style={styles.sectionTitle}>Recent Work</Text>
          <View style={styles.recentWorkGrid}>
            <View style={styles.recentWorkItem}>
              <View style={styles.recentWorkIcon}>📱</View>
              <Text style={styles.recentWorkTitle}>E-Commerce App</Text>
              <Text style={styles.recentWorkDesc}>React Native + Firebase</Text>
            </View>
            <View style={styles.recentWorkItem}>
              <View style={styles.recentWorkIcon}>🌐</View>
              <Text style={styles.recentWorkTitle}>SaaS Platform</Text>
              <Text style={styles.recentWorkDesc}>MERN Stack</Text>
            </View>
            <View style={styles.recentWorkItem}>
              <View style={styles.recentWorkIcon}>📊</View>
              <Text style={styles.recentWorkTitle}>Analytics Dashboard</Text>
              <Text style={styles.recentWorkDesc}>React + D3.js</Text>
            </View>
          </View>
        </View>

        <View style={styles.ctaCard}>
          <Text style={styles.ctaTitle}>Ready to Start Your Project?</Text>
          <Text style={styles.ctaText}>
            Let's discuss how I can help bring your mobile app idea to life. I'm available for new projects and collaborations.
          </Text>
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => navigation.navigate('ContactMe')}
          >
            <Text style={styles.ctaButtonText}>Hire Me</Text>
          </TouchableOpacity>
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
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
  },
  profileSection: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#fff',
  },
  imageBorder: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
    top: -5,
    left: -5,
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 5,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  title: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    fontWeight: '500',
  },
  bioCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  bioText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  button: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 15,
    borderRadius: 30,
    marginHorizontal: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonText: {
    color: '#667eea',
    fontSize: 16,
    fontWeight: '600',
  },
  outlinedButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#fff',
  },
  outlinedButtonText: {
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  expertiseContainer: {
    marginBottom: 40,
  },
  expertiseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  expertiseItem: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  expertiseIcon: {
    fontSize: 30,
    marginBottom: 10,
  },
  expertiseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 5,
    textAlign: 'center',
  },
  expertiseDesc: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  techStackContainer: {
    marginBottom: 40,
  },
  stackCategories: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  stackCategory: {
    marginBottom: 20,
  },
  stackCategoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 10,
  },
  stackList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  stackBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    margin: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  stackText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 10,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 10,
  },
  recentWorkContainer: {
    marginBottom: 20,
  },
  recentWorkGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  recentWorkItem: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  recentWorkIcon: {
    fontSize: 30,
    marginRight: 15,
    width: 40,
    textAlign: 'center',
  },
  recentWorkTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  recentWorkDesc: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  }, 
  ctaCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 25,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  ctaText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 20,
  },
  ctaButton: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  ctaButtonText: {
    color: '#667eea',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default HomePage;