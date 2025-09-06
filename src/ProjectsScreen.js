import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    Linking,
    Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';

const { width } = Dimensions.get('window');

const ProjectsScreen = ({ navigation }) => {
    // Sample project data
    const projects = [
        {
            id: 1,
            title: 'E-Commerce Mobile App',
            description: 'A full-featured e-commerce app with payment integration and real-time inventory tracking.',
            image: 'https://via.placeholder.com/300x200/667eea/ffffff?text=E-Commerce',
            technologies: ['React Native', 'Firebase', 'Stripe', 'Redux'],
            github: 'https://github.com/mudabir/ecommerce-app',
            demo: 'https://ecommerce-demo.com',
            featured: true,
        },
        {
            id: 2,
            title: 'Fitness Tracker',
            description: 'Workout tracking app with social features and personalized training plans.',
            image: 'https://via.placeholder.com/300x200/764ba2/ffffff?text=Fitness',
            technologies: ['React Native', 'Node.js', 'MongoDB', 'Express'],
            github: 'https://github.com/mudabir/fitness-tracker',
            demo: 'https://fitness-demo.com',
            featured: true,
        },
        {
            id: 3,
            title: 'Task Management App',
            description: 'Collaborative task management tool with real-time updates and team features.',
            image: 'https://via.placeholder.com/300x200/f093fb/ffffff?text=Tasks',
            technologies: ['React Native', 'Firebase', 'Redux', 'React Navigation'],
            github: 'https://github.com/mudabir/task-manager',
            demo: null,
            featured: false,
        },
        {
            id: 4,
            title: 'Weather Forecast App',
            description: 'Beautiful weather app with detailed forecasts and location-based alerts.',
            image: 'https://via.placeholder.com/300x200/667eea/ffffff?text=Weather',
            technologies: ['React Native', 'OpenWeather API', 'AsyncStorage', 'Maps'],
            github: 'https://github.com/mudabir/weather-app',
            demo: 'https://weather-demo.com',
            featured: false,
        },
        {
            id: 5,
            title: 'Recipe Finder',
            description: 'Discover recipes based on ingredients you have with meal planning features.',
            image: 'https://via.placeholder.com/300x200/764ba2/ffffff?text=Recipes',
            technologies: ['React Native', 'Spoonacular API', 'Redux', 'Animations'],
            github: 'https://github.com/mudabir/recipe-finder',
            demo: null,
            featured: false,
        },
        {
            id: 6,
            title: 'Travel Planner',
            description: 'Plan your trips with itinerary builder and expense tracking features.',
            image: 'https://via.placeholder.com/300x200/f093fb/ffffff?text=Travel',
            technologies: ['React Native', 'Firebase', 'Maps', 'Charts'],
            github: 'https://github.com/mudabir/travel-planner',
            demo: 'https://travel-demo.com',
            featured: false,
        },
    ];

    const openLink = (url) => {
        if (url) {
            Linking.openURL(url).catch(err =>
                console.error('Failed to open URL:', err)
            );
        }
    };

    const renderProject = (project) => (
        <View key={project.id} style={styles.projectCard}>
            {/* Project Image */}
            <Image
                source={{ uri: project.image }}
                style={styles.projectImage}
                resizeMode="cover"
            />

            {/* Featured Badge */}
            {project.featured && (
                <View style={styles.featuredBadge}>
                    <Text style={styles.featuredText}>Featured</Text>
                </View>
            )}

            {/* Project Details */}
            <View style={styles.projectDetails}>
                <Text style={styles.projectTitle}>{project.title}</Text>
                <Text style={styles.projectDescription}>{project.description}</Text>

                {/* Technologies */}
                <View style={styles.technologiesContainer}>
                    {project.technologies.map((tech, index) => (
                        <View key={index} style={styles.techBadge}>
                            <Text style={styles.techText}>{tech}</Text>
                        </View>
                    ))}
                </View>

                {/* Action Buttons */}
                <View style={styles.projectActions}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => openLink(project.github)}
                    >
                        <Ionicons name="logo-github" size={20} color="#fff" />
                        <Text style={styles.actionButtonText}>GitHub</Text>
                    </TouchableOpacity>

                    {project.demo && (
                        <TouchableOpacity
                            style={[styles.actionButton, styles.demoButton]}
                            onPress={() => openLink(project.demo)}
                        >
                            <Ionicons name="open-outline" size={20} color="#fff" />
                            <Text style={styles.actionButtonText}>Live Demo</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    );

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
                    <Text style={styles.headerTitle}>My Projects</Text>
                </View>

                {/* Introduction */}
                <View style={styles.introCard}>
                    <Text style={styles.introTitle}>Featured Work</Text>
                    <Text style={styles.introText}>
                        Here are some of my recent projects. Each project represents a unique challenge and solution, showcasing my skills in mobile development and UI/UX design.
                    </Text>
                </View>

                {/* Projects Grid */}
                <View style={styles.projectsGrid}>
                    {projects.map(project => renderProject(project))}
                </View>

                {/* Call to Action */}
                <View style={styles.ctaCard}>
                    <Text style={styles.ctaTitle}>Have a project in mind?</Text>
                    <Text style={styles.ctaText}>
                        I'm always interested in new opportunities and collaborations. Let's discuss how we can work together to bring your ideas to life!
                    </Text>
                    <TouchableOpacity
                        style={styles.ctaButton}
                        onPress={() => navigation.navigate('ContactMe')}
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
    projectsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    projectCard: {
        width: width > 600 ? '48%' : '100%',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        overflow: 'hidden',
    },
    projectImage: {
        width: '100%',
        height: 150,
    },
    featuredBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#4CAF50',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 12,
    },
    featuredText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    projectDetails: {
        padding: 15,
    },
    projectTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 8,
    },
    projectDescription: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 12,
    },
    technologiesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 15,
    },
    techBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        marginRight: 6,
        marginBottom: 6,
    },
    techText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '500',
    },
    projectActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    demoButton: {
        backgroundColor: 'rgba(76, 175, 80, 0.3)',
        borderColor: 'rgba(76, 175, 80, 0.5)',
    },
    actionButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 6,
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

export default ProjectsScreen;