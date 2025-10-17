// Portfolio specific JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    initPortfolioFilter();
    initProjectModals();
});

// Portfolio Filter Functionality
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    if (filterButtons.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-blue-600', 'dark:bg-blue-500', 'text-white');
                btn.classList.add('bg-gray-100', 'dark:bg-gray-800', 'text-gray-700', 'dark:text-gray-300');
            });
            
            // Add active class to clicked button
            button.classList.add('active', 'bg-blue-600', 'dark:bg-blue-500', 'text-white');
            button.classList.remove('bg-gray-100', 'dark:bg-gray-800', 'text-gray-700', 'dark:text-gray-300');
            
            // Get filter category
            const filterValue = button.getAttribute('data-filter');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (filterValue === 'all' || (itemCategory && itemCategory.includes(filterValue))) {
                    item.style.display = 'block';
                    // Optional: Re-trigger animation
                    item.classList.remove('animate-fade-in-up');
                    void item.offsetWidth; // Reflow hack
                    item.classList.add('animate-fade-in-up');
                } else {
                    item.style.display = 'none';
                    item.classList.remove('animate-fade-in-up');
                }
            });
        });
    });
}


// Project Modal Functionality
function initProjectModals() {
    // Initialize project data
    window.projectData = {
        techflow: {
            title: 'TechFlow E-commerce Platform',
            description: 'A comprehensive e-commerce solution built for a growing tech retailer, featuring advanced inventory management, real-time analytics, and seamless payment processing.',
            challenge: 'The client needed a scalable e-commerce platform that could handle high traffic volumes during peak sales periods while maintaining fast loading speeds and secure transactions.',
            solution: 'We developed a modern React-based frontend with a robust Node.js backend, implementing microservices architecture for better scalability and performance.',
            results: [
                '300% increase in online sales within first quarter',
                '50% reduction in page load times',
                '99.9% uptime during peak traffic periods',
                'Integrated with 15+ payment gateways'
            ],
            technologies: ['React', 'Node.js', 'MongoDB', 'Redis', 'AWS', 'Stripe API'],
            features: [
                'Advanced product search and filtering',
                'Real-time inventory management',
                'Multi-vendor marketplace support',
                'Comprehensive analytics dashboard',
                'Mobile-responsive design',
                'SEO optimization'
            ],
            year: '2024',
            duration: '4 months',
            team: '5 developers',
            category: 'E-commerce'
        },
        medcare: {
            title: 'MedCare Healthcare Mobile App',
            description: 'A comprehensive healthcare management mobile application designed to streamline patient care and improve communication between healthcare providers and patients.',
            challenge: 'Healthcare providers needed a secure, HIPAA-compliant mobile solution to manage patient appointments, medical records, and enable telemedicine consultations.',
            solution: 'We created a cross-platform mobile application using React Native with end-to-end encryption, secure authentication, and real-time communication capabilities.',
            results: [
                '60% reduction in appointment scheduling time',
                '40% increase in patient engagement',
                '95% user satisfaction rating',
                'HIPAA compliance certification achieved'
            ],
            technologies: ['React Native', 'Firebase', 'WebRTC', 'Node.js', 'MongoDB', 'AWS'],
            features: [
                'Appointment scheduling and management',
                'Secure messaging between patients and providers',
                'Telemedicine video consultations',
                'Medical records management',
                'Prescription management',
                'Health tracking and monitoring'
            ],
            year: '2024',
            duration: '6 months',
            team: '4 developers',
            category: 'Healthcare'
        },
        dataviz: {
            title: 'DataViz Analytics Platform',
            description: 'An advanced data visualization and analytics platform that transforms complex datasets into interactive, insightful dashboards for business intelligence.',
            challenge: 'The client struggled with analyzing large volumes of business data from multiple sources and needed a unified platform for data visualization and reporting.',
            solution: 'We built a powerful web application using Vue.js and D3.js for dynamic visualizations, with a Python backend for data processing and machine learning insights.',
            results: [
                '80% faster data analysis workflows',
                '45% improvement in decision-making speed',
                'Processing 10M+ data points daily',
                'Reduced reporting time by 70%'
            ],
            technologies: ['Vue.js', 'D3.js', 'Python', 'Pandas', 'PostgreSQL', 'Docker'],
            features: [
                'Interactive dashboards and charts',
                'Real-time data streaming',
                'Custom report generation',
                'Data export and sharing',
                'Machine learning insights',
                'Multi-source data integration'
            ],
            year: '2023',
            duration: '5 months',
            team: '6 developers',
            category: 'Analytics'
        },
        edulearn: {
            title: 'EduLearn Learning Management System',
            description: 'A complete learning management system designed for educational institutions to manage courses, track student progress, and facilitate online learning.',
            challenge: 'Educational institutions needed a comprehensive platform to deliver online courses, track student performance, and manage educational content effectively.',
            solution: 'We developed a full-stack LMS using Angular and .NET with comprehensive course management, assessment tools, and student tracking capabilities.',
            results: [
                '200+ courses successfully launched',
                '10,000+ active students enrolled',
                '90% completion rate improvement',
                '24/7 learning accessibility achieved'
            ],
            technologies: ['Angular', '.NET Core', 'SQL Server', 'SignalR', 'Azure', 'Redis'],
            features: [
                'Course creation and management',
                'Interactive assessments and quizzes',
                'Student progress tracking',
                'Discussion forums and collaboration',
                'Grade book and reporting',
                'Video streaming and content delivery'
            ],
            year: '2023',
            duration: '7 months',
            team: '8 developers',
            category: 'Education'
        },
        restaurant: {
            title: 'RestaurantPro Management System',
            description: 'A comprehensive restaurant management solution combining POS functionality, inventory management, and customer relationship management in one platform.',
            challenge: 'Restaurant owners needed an integrated solution to manage orders, inventory, staff, and customer relationships while improving operational efficiency.',
            solution: 'We created a full-stack application with React frontend and Express.js backend, featuring real-time order processing and comprehensive business analytics.',
            results: [
                '35% increase in order processing speed',
                '25% reduction in food waste',
                '50% improvement in inventory accuracy',
                '40% increase in customer retention'
            ],
            technologies: ['React', 'Express.js', 'PostgreSQL', 'Socket.io', 'Stripe', 'PWA'],
            features: [
                'Point of Sale (POS) system',
                'Inventory management and tracking',
                'Staff scheduling and management',
                'Customer loyalty programs',
                'Sales analytics and reporting',
                'Kitchen display system'
            ],
            year: '2023',
            duration: '4 months',
            team: '5 developers',
            category: 'Restaurant'
        },
        finance: {
            title: 'FinanceTracker Personal Finance App',
            description: 'A personal finance management mobile application that helps users track expenses, create budgets, and gain insights into their financial habits.',
            challenge: 'Users needed a simple yet powerful tool to manage personal finances, track spending patterns, and achieve their financial goals.',
            solution: 'We developed a cross-platform mobile app using Flutter with intelligent categorization, budget tracking, and financial insights powered by machine learning.',
            results: [
                '85% of users improved their saving habits',
                '70% reduction in overspending incidents',
                '4.8/5 average app store rating',
                '100,000+ downloads in first 6 months'
            ],
            technologies: ['Flutter', 'Dart', 'Firebase', 'Python ML', 'Plaid API', 'Chart.js'],
            features: [
                'Expense tracking and categorization',
                'Budget creation and monitoring',
                'Financial goal setting',
                'Bank account integration',
                'Spending pattern analysis',
                'Bill reminders and notifications'
            ],
            year: '2024',
            duration: '3 months',
            team: '4 developers',
            category: 'Finance'
        }
    };
}

// Open Project Modal
function openProjectModal(projectId) {
    const modal = document.getElementById('project-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalContent = document.getElementById('modal-content');
    const project = window.projectData[projectId];
    
    if (!project || !modal) return;
    
    modalTitle.textContent = project.title;
    
    modalContent.innerHTML = `
        <div class="grid md:grid-cols-2 gap-8 mb-8">
            <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">Project Overview</h4>
                <p class="text-gray-600 dark:text-gray-300 mb-6">${project.description}</p>
                
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div class="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                        <div class="text-sm text-gray-500 dark:text-gray-400 mb-1">Year</div>
                        <div class="font-semibold text-gray-900 dark:text-white">${project.year}</div>
                    </div>
                    <div class="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                        <div class="text-sm text-gray-500 dark:text-gray-400 mb-1">Duration</div>
                        <div class="font-semibold text-gray-900 dark:text-white">${project.duration}</div>
                    </div>
                    <div class="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                        <div class="text-sm text-gray-500 dark:text-gray-400 mb-1">Team Size</div>
                        <div class="font-semibold text-gray-900 dark:text-white">${project.team}</div>
                    </div>
                    <div class="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                        <div class="text-sm text-gray-500 dark:text-gray-400 mb-1">Category</div>
                        <div class="font-semibold text-gray-900 dark:text-white">${project.category}</div>
                    </div>
                </div>
            </div>
            
            <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">Technologies Used</h4>
                <div class="flex flex-wrap gap-2 mb-6">
                    ${project.technologies.map(tech => 
                        `<span class="bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium">${tech}</span>`
                    ).join('')}
                </div>
                
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">Key Features</h4>
                <ul class="space-y-2 mb-6">
                    ${project.features.map(feature => 
                        `<li class="flex items-center text-gray-700 dark:text-gray-300">
                            <i class="fas fa-check-circle text-green-600 dark:text-green-400 mr-3"></i>
                            ${feature}
                        </li>`
                    ).join('')}
                </ul>
            </div>
        </div>
        
        <div class="mb-8">
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">Challenge</h4>
            <p class="text-gray-600 dark:text-gray-300 mb-6">${project.challenge}</p>
            
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">Solution</h4>
            <p class="text-gray-600 dark:text-gray-300 mb-6">${project.solution}</p>
        </div>
        
        <div class="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl border border-transparent dark:border-gray-700">
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Results & Impact</h4>
            <div class="grid md:grid-cols-2 gap-4">
                ${project.results.map(result => 
                    `<div class="flex items-center text-gray-700 dark:text-gray-300">
                        <i class="fas fa-star text-yellow-500 dark:text-yellow-400 mr-3"></i>
                        ${result}
                    </div>`
                ).join('')}
            </div>
        </div>
        
        <div class="mt-8 text-center">
            <a href="contact.html" class="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors">
                Start Similar Project
            </a>
        </div>
    `;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Close Project Modal
function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if(modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

// Event listeners for closing the modal
const modal = document.getElementById('project-modal');
if (modal) {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeProjectModal();
        }
    });
}
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});