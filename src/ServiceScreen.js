import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';

const ServiceScreen = ({ navigation }) => {
  // Service offerings with details
  const services = [
    {
      id: 1,
      title: 'Mobile App Development',
      icon: '📱',
      description: 'End-to-end React Native app development for iOS and Android platforms.',
      features: [
        'Cross-platform development',
        'Custom UI/UX design',
        'API integration',
        'Performance optimization',
        'App store deployment'
      ],
      price: 'Starting at $2,500'
    },
    {
      id: 2,
      title: 'UI/UX Design',
      icon: '🎨',
      description: 'Modern, intuitive interface designs that enhance user experience and engagement.',
      features: [
        'User research & analysis',
        'Wireframing & prototyping',
        'Visual design systems',
        'Usability testing',
        'Design handoff to developers'
      ],
      price: 'Starting at $1,500'
    },
    {
      id: 3,
      title: 'App Maintenance & Support',
      icon: '🔧',
      description: 'Ongoing maintenance and support to keep your app running smoothly.',
      features: [
        'Bug fixes & updates',
        'Performance monitoring',
        'Security patches',
        'Feature enhancements',
        '24/7 support options'
      ],
      price: 'Starting at $500/month'
    },
    {
      id: 4,
      title: 'React Native Consulting',
      icon: '💡',
      description: 'Expert guidance for your React Native projects and development teams.',
      features: [
        'Architecture review',
        'Code optimization',
        'Best practices implementation',
        'Team training & mentoring',
        'Technical strategy planning'
      ],
      price: 'Starting at $100/hour'
    },
    {
      id: 5,
      title: 'Custom App Solutions',
      icon: '🚀',
      description: 'Tailored mobile solutions to meet your specific business requirements.',
      features: [
        'Requirement analysis',
        'Custom feature development',
        'Third-party integrations',
        'Scalable architecture',
        'End-to-end project management'
      ],
      price: 'Custom quote'
    }
  ];

  const handleContactPress = () => {
    Linking.openURL('mailto:mudabirkhanday@gmail.com?subject=Service Inquiry');
  };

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
          <Text style={styles.headerTitle}>My Services</Text>
        </View>

        {/* Introduction */}
        <View style={styles.introCard}>
          <Text style={styles.introTitle}>What I Offer</Text>
          <Text style={styles.introText}>
            I provide comprehensive mobile development and design services to help businesses create powerful, user-friendly applications. From concept to deployment, I'm here to bring your ideas to life.
          </Text>
        </View>

        {/* Services List */}
        {services.map((service) => (
          <View key={service.id} style={styles.serviceCard}>
            <View style={styles.serviceHeader}>
              <Text style={styles.serviceIcon}>{service.icon}</Text>
              <View style={styles.serviceTitleContainer}>
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.servicePrice}>{service.price}</Text>
              </View>
            </View>

            <Text style={styles.serviceDescription}>{service.description}</Text>

            <Text style={styles.featuresTitle}>Key Features:</Text>
            <View style={styles.featuresContainer}>
              {service.features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Text style={styles.featureBullet}>•</Text>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              style={styles.serviceButton}
              onPress={handleContactPress}
            >
              <Text style={styles.serviceButtonText}>Inquire About This Service</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Process Section */}
        <View style={styles.processCard}>
          <Text style={styles.processTitle}>How It Works</Text>
          <View style={styles.processSteps}>
            <View style={styles.processStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Consultation</Text>
                <Text style={styles.stepDescription}>We discuss your project requirements and goals</Text>
              </View>
            </View>

            <View style={styles.processStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Proposal</Text>
                <Text style={styles.stepDescription}>I provide a detailed proposal with timeline and cost</Text>
              </View>
            </View>

            <View style={styles.processStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Development</Text>
                <Text style={styles.stepDescription}>I build your solution with regular updates</Text>
              </View>
            </View>

            <View style={styles.processStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>4</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Delivery</Text>
                <Text style={styles.stepDescription}>Final product delivered with support and documentation</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Call to Action */}
        <View style={styles.ctaCard}>
          <Text style={styles.ctaTitle}>Ready to Start Your Project?</Text>
          <Text style={styles.ctaText}>
            Let's discuss how I can help bring your mobile app idea to life. I'm available for new projects and collaborations.
          </Text>
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={handleContactPress}
          >
            <Text style={styles.ctaButtonText}>Get In Touch</Text>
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
  introCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  introTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  introText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  serviceCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  serviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  serviceIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  serviceTitleContainer: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 5,
  },
  servicePrice: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  serviceDescription: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 15,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 10,
  },
  featuresContainer: {
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  featureBullet: {
    color: '#fff',
    fontSize: 16,
    marginRight: 10,
    marginTop: 3,
  },
  featureText: {
    color: '#fff',
    fontSize: 16,
    flex: 1,
    lineHeight: 24,
  },
  serviceButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  serviceButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  processCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  processTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  processSteps: {
    marginBottom: 10,
  },
  processStep: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  stepNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepNumberText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 5,
  },
  stepDescription: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    lineHeight: 24,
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

export default ServiceScreen;