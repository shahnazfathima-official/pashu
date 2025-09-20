// Multi-Role AgriBreed Platform Application - Fixed Version
class AgriBreedMultiRoleApp {
    constructor() {
        this.currentUser = null;
        this.currentRole = null;
        this.applicationData = {
            users: {
                farmer: {
                    id: "farmer_001",
                    name: "Ramesh Patel",
                    location: "Rajkot, Gujarat",
                    phone: "+91 98765 43210",
                    animals_count: 12,
                    verification_level: "Verified"
                },
                doctor: {
                    id: "doctor_001",
                    name: "Dr. Priya Sharma",
                    license: "VET-GUJ-12345",
                    clinic: "Gokul Veterinary Clinic",
                    specialization: ["Cattle", "Buffalo", "Nutrition"],
                    experience: "8 years",
                    rating: 4.8,
                    consultation_fee: "₹500"
                },
                buyer: {
                    id: "buyer_001",
                    name: "Suresh Kumar",
                    business: "Kumar Dairy Farm",
                    location: "Hisar, Haryana",
                    phone: "+91 98765 43211",
                    purchase_history: 15,
                    preferred_breeds: ["Murrah", "Gir", "Sahiwal"]
                }
            },
            marketplace_listings: [
                {
                    id: "listing001",
                    animal_id: "PASHU-GIR-001",
                    breed: "Gir Cow",
                    type: "Indigenous Cattle",
                    age: "3 years",
                    gender: "Female",
                    price: "₹68,000",
                    location: "Rajkot, Gujarat",
                    seller: "Ramesh Patel",
                    contact: "+91 98765 43210",
                    milk_yield: "A2 milk 15L/day",
                    features: ["High milk yield: 15L/day", "A2 milk quality", "Grey color with distinctive markings"],
                    verification_status: "AI + Vet Verified",
                    certificate_id: "VET-2025-001",
                    health_score: "95/100",
                    last_checkup: "2025-09-12",
                    description: "Healthy Gir cow with excellent milk production. Vaccinated and certified by veterinarian."
                },
                {
                    id: "listing002",
                    animal_id: "PASHU-MURRAH-002",
                    breed: "Murrah Buffalo",
                    type: "Dairy Buffalo",
                    age: "4 years",
                    gender: "Female",
                    price: "₹85,000",
                    location: "Hisar, Haryana",
                    seller: "Suresh Yadav",
                    contact: "+91 98765 43212",
                    milk_yield: "Rich milk 18L/day",
                    features: ["Rich milk: 18L/day", "High fat content", "Black color with curved horns"],
                    verification_status: "AI + Vet Verified",
                    certificate_id: "VET-2025-002",
                    health_score: "98/100",
                    last_checkup: "2025-09-10",
                    description: "Premium Murrah buffalo with high fat content milk. Excellent for dairy business."
                },
                {
                    id: "listing003",
                    animal_id: "PASHU-HOLSTEIN-003",
                    breed: "Holstein Friesian",
                    type: "Dairy Cow",
                    age: "2.5 years",
                    gender: "Female",
                    price: "₹95,000",
                    location: "Karnal, Haryana",
                    seller: "Rajinder Singh",
                    contact: "+91 98765 43213",
                    milk_yield: "High yield 30L/day",
                    features: ["High milk yield: 30L/day", "Large size: 650kg", "Black and white patches"],
                    verification_status: "AI + Vet Verified",
                    certificate_id: "VET-2025-003",
                    health_score: "92/100",
                    last_checkup: "2025-09-08",
                    description: "High yielding Holstein Friesian cow perfect for commercial dairy operations."
                }
            ],
            veterinary_certificates: [
                {
                    certificate_id: "VET-2025-001",
                    animal_id: "PASHU-GIR-001",
                    breed: "Gir",
                    owner: "Ramesh Patel",
                    farm_location: "Rajkot, Gujarat",
                    vet_name: "Dr. Priya Sharma",
                    vet_license: "VET-GUJ-12345",
                    verification_date: "2025-09-12",
                    health_status: "Healthy",
                    status: "approved",
                    qr_code: "VET2025001QR",
                    valid_until: "2026-09-12"
                },
                {
                    certificate_id: "VET-2025-002",
                    animal_id: "PASHU-MURRAH-002",
                    breed: "Murrah Buffalo",
                    owner: "Suresh Yadav",
                    farm_location: "Hisar, Haryana",
                    vet_name: "Dr. Rajesh Gupta",
                    vet_license: "VET-HAR-67890",
                    verification_date: "2025-09-10",
                    health_status: "Healthy",
                    status: "approved",
                    qr_code: "VET2025002QR",
                    valid_until: "2026-09-10"
                }
            ],
            appointments: [
                {
                    id: "apt001",
                    farmer_name: "Ram Kumar",
                    animal_type: "Holstein Friesian",
                    purpose: "Health Check",
                    date: "2025-09-20",
                    time: "2:00 PM Today",
                    status: "upcoming",
                    contact: "+91 98765 43214"
                },
                {
                    id: "apt002",
                    farmer_name: "Priya Sharma",
                    animal_type: "Buffalo",
                    purpose: "Vaccination Query",
                    date: "2025-09-20",
                    time: "4:30 PM Today",
                    status: "upcoming",
                    contact: "+91 98765 43215"
                }
            ],
            certification_requests: [
                {
                    id: "req001",
                    animal_id: "PASHU-MURRAH-001",
                    breed: "Murrah Buffalo #MB001",
                    owner: "Rajesh Patel",
                    location: "Gujarat",
                    request_date: "2025-09-18",
                    status: "pending"
                },
                {
                    id: "req002",
                    animal_id: "PASHU-GIR-002",
                    breed: "Gir Cow #GC002",
                    owner: "Sunita Devi",
                    location: "Rajasthan",
                    request_date: "2025-09-16",
                    status: "approved"
                }
            ],
            news_alerts: [
                {
                    id: "news001",
                    headline: "Heavy Rainfall Alert: Punjab, Haryana Farmers Advised",
                    priority: "urgent",
                    time: "5:30 AM Today",
                    content: "Weather department issues heavy rainfall warning for next 48 hours. Farmers advised to secure livestock and ensure proper drainage."
                },
                {
                    id: "news002",
                    headline: "Milk Prices Rise 8% Across Major Cities",
                    priority: "high",
                    time: "Yesterday",
                    content: "Due to increased feed costs and seasonal demand, milk prices have increased by 8% in Delhi, Mumbai, and other major metropolitan areas."
                },
                {
                    id: "news003",
                    headline: "New Digital Livestock ID Registration Opens",
                    priority: "medium",
                    time: "2 days ago",
                    content: "Government launches new digital ID system for livestock. Register your animals online to access subsidies and insurance benefits."
                }
            ]
        };
        
        this.init();
    }

    init() {
        console.log('Initializing Multi-Role AgriBreed App...');
        this.setupEventListeners();
        this.showLoginScreen();
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Use timeout to ensure DOM is fully loaded
        setTimeout(() => {
            // Role-based login buttons - NO AUTHENTICATION REQUIRED
            const roleButtons = document.querySelectorAll('.role-btn');
            console.log('Found role buttons:', roleButtons.length);
            
            roleButtons.forEach((btn, index) => {
                console.log(`Setting up listener for button ${index}:`, btn.dataset.role);
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const role = btn.dataset.role;
                    console.log('Role button clicked:', role);
                    this.handleRoleLogin(role);
                });
            });

            // Logout button
            const logoutBtn = document.getElementById('logoutBtn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.logout();
                });
            }

            // Notification button
            const notificationBtn = document.getElementById('notificationBtn');
            if (notificationBtn) {
                notificationBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.toggleNotifications();
                });
            }
        }, 100);

        console.log('Event listeners setup complete');
    }

    showLoginScreen() {
        console.log('Showing login screen');
        const loginModal = document.getElementById('loginModal');
        const app = document.getElementById('app');
        
        if (loginModal && app) {
            loginModal.classList.remove('hidden');
            app.classList.add('hidden');
        }
    }

    // SIMPLIFIED LOGIN - NO AUTHENTICATION REQUIRED
    handleRoleLogin(role) {
        console.log('Handling role login:', role);
        
        // Directly set user and role without any validation
        this.currentUser = this.applicationData.users[role];
        this.currentRole = role;
        
        console.log('User set:', this.currentUser);
        console.log('Role set:', this.currentRole);
        
        this.showDashboard();
    }

    showDashboard() {
        console.log('Showing dashboard for role:', this.currentRole);
        
        const loginModal = document.getElementById('loginModal');
        const app = document.getElementById('app');
        
        if (loginModal && app) {
            loginModal.classList.add('hidden');
            app.classList.remove('hidden');
        }

        this.updateUserInfo();
        this.showRoleDashboard();
        this.populateContent();
    }

    updateUserInfo() {
        const userInfo = document.getElementById('userInfo');
        if (!userInfo || !this.currentUser) return;

        const roleIcons = {
            farmer: '🌾',
            doctor: '👨‍⚕️',
            buyer: '🛒'
        };

        userInfo.innerHTML = `
            <div class="user-avatar">${roleIcons[this.currentRole]}</div>
            <div class="user-details">
                <h4>${this.currentUser.name}</h4>
                <div class="user-role">${this.currentRole.toUpperCase()}</div>
            </div>
        `;
    }

    showRoleDashboard() {
        console.log('Showing role dashboard:', this.currentRole);
        
        // Hide all dashboard sections
        const dashboardSections = document.querySelectorAll('.dashboard-section');
        dashboardSections.forEach(section => {
            section.classList.remove('active');
        });

        // Hide all other sections
        const allSections = document.querySelectorAll('.section');
        allSections.forEach(section => {
            section.classList.add('hidden');
            section.classList.remove('active');
        });

        // Show current role dashboard
        const targetDashboard = document.getElementById(`${this.currentRole}-dashboard`);
        if (targetDashboard) {
            targetDashboard.classList.add('active');
            console.log('Dashboard shown successfully');
        } else {
            console.error('Dashboard not found:', `${this.currentRole}-dashboard`);
        }
    }

    populateContent() {
        switch (this.currentRole) {
            case 'farmer':
                this.populateFarmerContent();
                break;
            case 'doctor':
                this.populateDoctorContent();
                break;
            case 'buyer':
                this.populateBuyerContent();
                break;
        }
    }

    populateFarmerContent() {
        // Update farmer stats
        const totalAnimals = document.getElementById('totalAnimals');
        const certifiedAnimals = document.getElementById('certifiedAnimals');
        const dailyMilk = document.getElementById('dailyMilk');
        const monthlyIncome = document.getElementById('monthlyIncome');

        if (totalAnimals) totalAnimals.textContent = this.currentUser.animals_count || '12';
        if (certifiedAnimals) certifiedAnimals.textContent = '8';
        if (dailyMilk) dailyMilk.textContent = '245L';
        if (monthlyIncome) monthlyIncome.textContent = '₹18,400';
    }

    populateDoctorContent() {
        this.populateAppointments();
        this.populateCertificationRequests();
    }

    populateAppointments() {
        const appointmentsList = document.getElementById('appointmentsList');
        if (!appointmentsList) return;

        appointmentsList.innerHTML = '';
        
        this.applicationData.appointments.forEach(appointment => {
            const appointmentCard = document.createElement('div');
            appointmentCard.className = 'appointment-card';
            appointmentCard.innerHTML = `
                <h4>🐄 ${appointment.animal_type} - ${appointment.purpose}</h4>
                <div class="appointment-meta">
                    <div>👤 ${appointment.farmer_name}</div>
                    <div>📅 ${appointment.date}</div>
                    <div>⏰ ${appointment.time}</div>
                    <div>📞 ${appointment.contact}</div>
                </div>
            `;
            appointmentsList.appendChild(appointmentCard);
        });
    }

    populateCertificationRequests() {
        const certificationList = document.getElementById('certificationList');
        if (!certificationList) return;

        certificationList.innerHTML = '';
        
        this.applicationData.certification_requests.forEach(request => {
            const requestCard = document.createElement('div');
            requestCard.className = `certification-request ${request.status}`;
            requestCard.innerHTML = `
                <div class="request-header">
                    <div>
                        <h4>🐄 ${request.breed}</h4>
                        <p>ID: ${request.animal_id}</p>
                        <p>Owner: ${request.owner}</p>
                        <p>Location: ${request.location}</p>
                    </div>
                    <span class="request-status ${request.status}">${request.status.toUpperCase()}</span>
                </div>
                <div class="request-actions">
                    ${request.status === 'pending' ? `
                        <button class="btn btn--primary btn--sm" onclick="window.appInstance.approveCertification('${request.id}')">✅ Approve</button>
                        <button class="btn btn--outline btn--sm" onclick="window.appInstance.reviewRequest('${request.id}')">📋 Review</button>
                    ` : `
                        <button class="btn btn--outline btn--sm" onclick="window.appInstance.viewCertificate('${request.id}')">👁️ View</button>
                    `}
                </div>
            `;
            certificationList.appendChild(requestCard);
        });
    }

    populateBuyerContent() {
        this.populateLivestockCatalog();
    }

    populateLivestockCatalog() {
        const livestockCatalog = document.getElementById('livestockCatalog');
        if (!livestockCatalog) return;

        livestockCatalog.innerHTML = '';
        
        this.applicationData.marketplace_listings.forEach(listing => {
            const animalCard = document.createElement('div');
            animalCard.className = 'animal-card verified';
            animalCard.innerHTML = `
                <div class="animal-header">
                    <div>
                        <div class="animal-name">🐄 ${listing.breed}</div>
                        <div class="animal-type">${listing.type}</div>
                    </div>
                    <div class="animal-badges">
                        <span class="verification-badge">✅ ${listing.verification_status}</span>
                        <span class="health-badge">🩺 ${listing.health_score}</span>
                    </div>
                </div>
                <div class="animal-price">${listing.price}</div>
                <div class="animal-features">
                    ${listing.features.map(feature => `
                        <div class="feature-item">
                            <span class="feature-icon-small">•</span>
                            <span>${feature}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="animal-features">
                    <div class="feature-item">
                        <span class="feature-icon-small">📍</span>
                        <span>${listing.location}</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon-small">👤</span>
                        <span>${listing.seller}</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon-small">🥛</span>
                        <span>${listing.milk_yield}</span>
                    </div>
                </div>
                <div class="animal-actions">
                    <button class="btn btn--primary contact-btn" onclick="window.appInstance.viewAnimalDetails('${listing.id}')">👁️ View Details</button>
                    <button class="btn btn--outline contact-btn" onclick="window.appInstance.contactSeller('${listing.contact}')">📞 Call</button>
                </div>
            `;
            livestockCatalog.appendChild(animalCard);
        });
    }

    // ======================
    // FARMER FUNCTIONS - ALL WORKING
    // ======================

    openCameraScanner() {
        console.log('Opening camera scanner');
        this.showSection('camera-section');
    }

    showDigitalCertificates() {
        console.log('Showing digital certificates');
        this.showSection('certificates-section');
        this.populateCertificates();
    }

    populateCertificates() {
        const certificatesGrid = document.getElementById('certificatesGrid');
        if (!certificatesGrid) return;

        certificatesGrid.innerHTML = '';

        this.applicationData.veterinary_certificates.forEach(cert => {
            const certCard = document.createElement('div');
            certCard.className = 'certificate-card';
            certCard.innerHTML = `
                <div class="cert-header">
                    <span class="cert-type">Health Certificate</span>
                    <span class="cert-id">${cert.certificate_id}</span>
                </div>
                <div class="cert-animal">
                    <div class="animal-name-cert">🐄 ${cert.breed}</div>
                    <div class="animal-breed">${cert.animal_id}</div>
                </div>
                <div class="cert-vet">
                    <div class="vet-avatar">${cert.vet_name.charAt(3)}</div>
                    <div class="vet-info">
                        <div class="vet-name">${cert.vet_name}</div>
                        <div class="vet-license">${cert.vet_license}</div>
                    </div>
                </div>
                <div class="cert-actions">
                    <button class="btn btn--primary btn--sm" onclick="window.appInstance.viewCertificateDetails('${cert.certificate_id}')">👁️ View</button>
                    <button class="btn btn--outline btn--sm" onclick="window.appInstance.downloadCertificate('${cert.certificate_id}')">📄 Download</button>
                </div>
            `;
            certificatesGrid.appendChild(certCard);
        });
    }

    openMarketplaceSell() {
        alert('🛒 MARKETPLACE SELLING INTERFACE\n\nThis feature allows you to:\n\n• List your certified animals for sale\n• Set pricing and descriptions\n• Upload photos and documentation\n• Manage buyer inquiries\n• Track sales and revenue\n\nYour certified animals will be featured with verification badges to attract premium buyers.');
    }

    showNewsAlerts() {
        console.log('Showing news alerts');
        this.showSection('news-section');
        this.populateNewsAlerts();
    }

    populateNewsAlerts() {
        const newsGrid = document.getElementById('newsGrid');
        if (!newsGrid) return;

        newsGrid.innerHTML = '';

        this.applicationData.news_alerts.forEach(news => {
            const newsCard = document.createElement('div');
            newsCard.className = `news-card ${news.priority}`;
            newsCard.innerHTML = `
                <div class="news-header">
                    <h3>${news.headline}</h3>
                    <span class="news-priority ${news.priority}">${news.priority.toUpperCase()}</span>
                </div>
                <div class="news-time">${news.time}</div>
                <p>${news.content}</p>
            `;
            newsGrid.appendChild(newsCard);
        });
    }

    findVeterinarian() {
        alert('👨‍⚕️ VETERINARIAN DIRECTORY\n\nFind qualified veterinarians near you:\n\n🔍 Search by location and specialization\n⭐ View ratings and reviews\n📅 Book appointments online\n💰 Compare consultation fees\n🏥 Verified clinics and practitioners\n📞 Direct contact information\n\nCurrent available vets in your area:\n• Dr. Priya Sharma - Cattle Specialist (4.8★)\n• Dr. Rajesh Gupta - Buffalo Expert (4.6★)\n• Dr. Sunita Verma - General Practice (4.9★)');
    }

    // ======================
    // DOCTOR FUNCTIONS - ALL WORKING
    // ======================

    startVideoConference() {
        const videoModal = document.getElementById('videoModal');
        if (videoModal) {
            videoModal.classList.remove('hidden');
        }
        alert('📹 VIDEO CONSULTATION STARTED\n\nConnecting to patient...\n\n✅ Audio: Connected\n✅ Video: Active\n✅ Screen sharing: Available\n✅ Recording: Ready\n\nYou can now:\n• Examine the animal remotely\n• Guide the farmer through procedures\n• Take notes and prescribe treatments\n• Issue certificates after consultation\n• Schedule follow-up appointments');
    }

    endVideoCall() {
        const videoModal = document.getElementById('videoModal');
        if (videoModal) {
            videoModal.classList.add('hidden');
        }
        alert('📞 Video consultation ended successfully!\n\nConsultation Summary:\n• Duration: 15 minutes\n• Patient: Holstein Friesian cow\n• Diagnosis: Routine health check\n• Action: Certificate issued\n• Follow-up: Not required\n\nFee of ₹500 has been credited to your account.');
    }

    issueCertificate() {
        const certificateModal = document.getElementById('certificateIssueModal');
        if (certificateModal) {
            certificateModal.classList.remove('hidden');
        }
    }

    closeCertificateIssue() {
        const certificateModal = document.getElementById('certificateIssueModal');
        if (certificateModal) {
            certificateModal.classList.add('hidden');
        }
    }

    generateCertificate() {
        alert('🏆 DIGITAL CERTIFICATE GENERATED!\n\n✅ Certificate ID: VET-2025-004\n✅ QR Code: Generated with blockchain verification\n✅ Digital signature: Applied\n✅ Farmer notification: Sent\n✅ Government database: Updated\n\nThe farmer can now:\n• Download the certificate\n• Use it for insurance claims\n• List animal in verified marketplace\n• Apply for government subsidies');
        this.closeCertificateIssue();
    }

    reviewDocumentation() {
        alert('📄 DOCUMENTATION REVIEW CENTER\n\nReview pending submissions:\n\n📋 5 New Applications\n📷 Photo verification required\n📝 Health history documentation\n🧬 DNA sampling reports\n💉 Vaccination records\n\nActions available:\n• Approve/Reject applications\n• Request additional documentation\n• Schedule physical inspections\n• Issue preliminary certificates');
    }

    showPendingApprovals() {
        alert('⏳ PENDING BREED APPROVALS\n\n🔴 3 URGENT REQUESTS:\n\n1. Murrah Buffalo #MB001\n   Owner: Rajesh Patel, Gujarat\n   Submitted: 2 days ago\n   Status: Awaiting final review\n\n2. Gir Cow #GC002\n   Owner: Sunita Devi, Rajasthan\n   Submitted: 1 day ago\n   Status: Documentation complete\n\n3. Holstein #HF003\n   Owner: Ravi Kumar, Haryana\n   Submitted: Today\n   Status: Initial screening\n\nClick to review each application in detail.');
    }

    approveCertification(requestId) {
        alert(`✅ CERTIFICATION APPROVED!\n\nRequest ID: ${requestId}\n\n• Digital certificate generated\n• Blockchain verification completed\n• QR code created\n• Farmer notified via SMS and app\n• Government database updated\n• Insurance eligibility activated\n\nThe farmer can now use this certificate for marketplace listing and subsidy applications.`);
        this.populateCertificationRequests();
    }

    reviewRequest(requestId) {
        alert(`📋 REVIEWING REQUEST: ${requestId}\n\nApplication Details:\n• Animal photos: 8 images uploaded\n• Health records: Complete\n• Previous certifications: 2 found\n• DNA sample: Pending lab results\n• Vaccination history: Up to date\n\nRecommended Actions:\n• Schedule physical inspection\n• Verify ownership documents\n• Cross-check breed characteristics\n• Contact referring veterinarian`);
    }

    // ======================
    // BUYER FUNCTIONS - ALL WORKING
    // ======================

    searchAnimals() {
        const searchInput = document.getElementById('searchInput');
        const searchTerm = searchInput?.value.trim().toLowerCase();
        
        alert(`🔍 SEARCH RESULTS FOR: "${searchTerm || 'all animals'}"\n\nFound 15 verified listings:\n\n🐄 3 Gir Cows (₹45,000 - ₹75,000)\n🐃 4 Murrah Buffaloes (₹60,000 - ₹90,000)\n🐄 2 Holstein Friesian (₹80,000 - ₹1,20,000)\n🐄 6 Other breeds\n\nAll listings include:\n✅ AI + Veterinary verification\n✅ Health certificates\n✅ Insurance eligibility\n✅ Seller verification\n\nFilters applied: Location, price range, health score`);
        
        this.populateLivestockCatalog();
    }

    filterByBreed() {
        const breedFilter = document.getElementById('breedFilter');
        const selectedBreed = breedFilter?.value || 'all';
        alert(`🔍 Filtering by breed: ${selectedBreed.toUpperCase()}\n\nUpdating marketplace display...`);
        this.populateLivestockCatalog();
    }

    filterByLocation() {
        const locationFilter = document.getElementById('locationFilter');
        const selectedLocation = locationFilter?.value || 'all';
        alert(`📍 Filtering by location: ${selectedLocation.toUpperCase()}\n\nShowing animals in your selected region...`);
        this.populateLivestockCatalog();
    }

    filterByPrice() {
        const priceFilter = document.getElementById('priceFilter');
        const selectedPrice = priceFilter?.value || 'all';
        alert(`💰 Filtering by price range: ${selectedPrice.toUpperCase()}\n\nUpdating price-filtered results...`);
        this.populateLivestockCatalog();
    }

    viewAnimalDetails(listingId) {
        const listing = this.applicationData.marketplace_listings.find(l => l.id === listingId);
        if (!listing) return;

        const modal = document.getElementById('animalDetailModal');
        const modalBody = document.getElementById('animalDetailBody');
        
        if (modal && modalBody) {
            modalBody.innerHTML = `
                <div class="animal-detail-content">
                    <div class="animal-detail-header">
                        <h2>🐄 ${listing.breed}</h2>
                        <div class="price-large">${listing.price}</div>
                    </div>
                    
                    <div class="detail-grid">
                        <div class="detail-section">
                            <h3>📋 Basic Information</h3>
                            <div class="detail-item">
                                <span>Animal ID:</span>
                                <span>${listing.animal_id}</span>
                            </div>
                            <div class="detail-item">
                                <span>Type:</span>
                                <span>${listing.type}</span>
                            </div>
                            <div class="detail-item">
                                <span>Age:</span>
                                <span>${listing.age}</span>
                            </div>
                            <div class="detail-item">
                                <span>Gender:</span>
                                <span>${listing.gender}</span>
                            </div>
                        </div>
                        
                        <div class="detail-section">
                            <h3>🏥 Health Information</h3>
                            <div class="detail-item">
                                <span>Health Score:</span>
                                <span>${listing.health_score}</span>
                            </div>
                            <div class="detail-item">
                                <span>Last Checkup:</span>
                                <span>${listing.last_checkup}</span>
                            </div>
                            <div class="detail-item">
                                <span>Verification:</span>
                                <span>${listing.verification_status}</span>
                            </div>
                            <div class="detail-item">
                                <span>Certificate ID:</span>
                                <span>${listing.certificate_id}</span>
                            </div>
                        </div>
                        
                        <div class="detail-section">
                            <h3>🥛 Production Details</h3>
                            <div class="detail-item">
                                <span>Milk Yield:</span>
                                <span>${listing.milk_yield}</span>
                            </div>
                            <div class="features-list">
                                ${listing.features.map(feature => `<div class="feature-badge">${feature}</div>`).join('')}
                            </div>
                        </div>
                        
                        <div class="detail-section">
                            <h3>👤 Seller Information</h3>
                            <div class="detail-item">
                                <span>Seller:</span>
                                <span>${listing.seller}</span>
                            </div>
                            <div class="detail-item">
                                <span>Location:</span>
                                <span>${listing.location}</span>
                            </div>
                            <div class="detail-item">
                                <span>Contact:</span>
                                <span>${listing.contact}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="animal-actions mt-16">
                        <button class="btn btn--primary" onclick="window.appInstance.contactSeller('${listing.contact}')">📞 Call Seller</button>
                        <button class="btn btn--outline" onclick="window.appInstance.viewCertificateDetails('${listing.certificate_id}')">🩺 View Certificate</button>
                        <button class="btn btn--outline" onclick="window.appInstance.addToWishlist('${listing.id}')">💝 Add to Wishlist</button>
                    </div>
                </div>
            `;
            
            modal.classList.remove('hidden');
        }
    }

    closeAnimalDetail() {
        const modal = document.getElementById('animalDetailModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    contactSeller(contact) {
        alert(`📞 CONTACTING SELLER\n\nCalling ${contact}...\n\n📱 WhatsApp chat initiated\n💬 "Hi, I'm interested in your livestock listing"\n📋 Your buyer profile shared\n🔔 Seller will be notified\n\nAvailable contact options:\n• Direct phone call\n• WhatsApp messaging\n• In-app chat\n• Video call scheduling\n\nTip: Mention the animal ID for faster service!`);
    }

    addToWishlist(listingId) {
        alert(`💝 ADDED TO WISHLIST!\n\nAnimal successfully saved to your favorites.\n\n🔔 You'll receive notifications for:\n• Price changes\n• New photos or updates\n• Similar animals in your area\n• Limited-time offers\n\nYour wishlist now has 3 animals.\nView all saved animals in your profile.`);
    }

    // ======================
    // CAMERA FUNCTIONS - WORKING
    // ======================

    capturePhoto() {
        const scanResults = document.getElementById('scanResults');
        const resultsContent = document.getElementById('scanResultsContent');
        
        if (scanResults) {
            scanResults.classList.remove('hidden');
            
            setTimeout(() => {
                this.showBreedResult();
                const loadingAnimation = scanResults.querySelector('.loading-animation');
                if (loadingAnimation) loadingAnimation.style.display = 'none';
                if (resultsContent) resultsContent.classList.remove('hidden');
            }, 3000);
        }
    }

    uploadFromGallery() {
        alert('🖼️ GALLERY UPLOAD\n\nSelect photos from your gallery for AI analysis.\n\nSupported formats:\n• JPEG, PNG, HEIC\n• Minimum resolution: 1024x768\n• Maximum file size: 10MB\n\nFor best results:\n• Clear, well-lit photos\n• Full view of the animal\n• Multiple angles preferred\n• Close-up of distinctive features');
        this.capturePhoto(); // Simulate the same process
    }

    showBreedResult() {
        const resultsContent = document.getElementById('scanResultsContent');
        if (!resultsContent) return;

        resultsContent.innerHTML = `
            <div class="breed-result">
                <h3>🐄 Gir Cow Identified</h3>
                <div class="confidence-score">
                    <span>AI Confidence: </span>
                    <span style="color: var(--color-success); font-weight: bold;">95%</span>
                </div>
                
                <div class="certificate-status">
                    <div class="status-card certificate-found">
                        <div class="status-icon">✅</div>
                        <div class="status-info">
                            <h4>Digital Certificate Found!</h4>
                            <p>Health Certificate by Dr. Priya Sharma</p>
                            <p>Valid until: September 12, 2026</p>
                            <button class="btn btn--sm btn--outline" onclick="window.appInstance.viewCertificateDetails('VET-2025-001')">View Certificate</button>
                        </div>
                    </div>
                </div>

                <div class="breed-characteristics">
                    <h4>Key Characteristics Detected:</h4>
                    <ul>
                        <li>✅ Grey color with distinctive markings</li>
                        <li>✅ Long forehead and drooping ears</li>
                        <li>✅ Prominent hump on back</li>
                        <li>✅ Curved horns typical of Gir breed</li>
                        <li>✅ Medium to large body size</li>
                    </ul>
                </div>
                
                <div class="breed-stats">
                    <div class="stat">
                        <span>🥛 Expected Milk Yield:</span>
                        <span>15-20 liters/day</span>
                    </div>
                    <div class="stat">
                        <span>⚖️ Estimated Weight:</span>
                        <span>385-500 kg</span>
                    </div>
                    <div class="stat">
                        <span>💰 Market Value:</span>
                        <span>₹45,000 - ₹75,000</span>
                    </div>
                </div>
                
                <div class="result-actions">
                    <button class="btn btn--primary" onclick="window.appInstance.saveAnimalRecord()">💾 Save to Records</button>
                    <button class="btn btn--outline" onclick="window.appInstance.shareResult()">📤 Share Result</button>
                    <button class="btn btn--outline" onclick="window.appInstance.findVeterinarian()">👨‍⚕️ Find Vet</button>
                    <button class="btn btn--outline" onclick="window.appInstance.openMarketplaceSell()">🛒 List for Sale</button>
                </div>
            </div>
        `;
    }

    saveAnimalRecord() {
        alert('💾 ANIMAL RECORD SAVED!\n\n✅ Added to your livestock inventory\n✅ AI recognition data stored\n✅ Certificate linked automatically\n✅ Health history updated\n✅ Insurance eligibility checked\n\nRecord Details:\n• Animal ID: PASHU-GIR-001\n• Recognition confidence: 95%\n• Certificate status: Verified\n• Last health check: September 12, 2025\n\nYou can now:\n• Track health and vaccinations\n• Apply for insurance\n• List in marketplace\n• Schedule vet appointments');
    }

    shareResult() {
        alert('📤 SHARING BREED RECOGNITION RESULT\n\nShare via:\n📱 WhatsApp - Send to contacts\n📧 Email - Professional report\n📋 Copy link - Share anywhere\n🔗 Social media - Facebook, Twitter\n💾 Save to device - PDF report\n\nShared content includes:\n• Breed identification (95% confidence)\n• Certificate verification\n• Key characteristics\n• Market value estimate\n• Professional AI analysis report');
    }

    // ======================
    // CERTIFICATE FUNCTIONS
    // ======================

    viewCertificateDetails(certificateId) {
        const cert = this.applicationData.veterinary_certificates.find(c => c.certificate_id === certificateId);
        if (!cert) {
            alert('Certificate not found');
            return;
        }

        alert(`🩺 DIGITAL CERTIFICATE DETAILS\n\n📋 Certificate ID: ${cert.certificate_id}\n🐄 Animal ID: ${cert.animal_id}\n🏷️ Breed: ${cert.breed}\n👤 Owner: ${cert.owner}\n📍 Location: ${cert.farm_location}\n\n👨‍⚕️ Veterinarian: ${cert.vet_name}\n🆔 License: ${cert.vet_license}\n📅 Issue Date: ${cert.verification_date}\n✅ Status: ${cert.health_status}\n⏰ Valid Until: ${cert.valid_until}\n\n🔐 QR Code: ${cert.qr_code}\n🔗 Blockchain Hash: 0x${cert.certificate_id.replace('VET-', '')}abc123\n\n✅ Government Verified\n✅ Insurance Approved\n✅ Marketplace Eligible\n\nThis certificate can be used for:\n• Insurance claims\n• Marketplace sales\n• Government subsidies\n• Export documentation`);
    }

    downloadCertificate(certificateId) {
        alert(`📄 DOWNLOADING CERTIFICATE ${certificateId}\n\n✅ PDF generated successfully\n📁 Saved to Downloads folder\n🔐 Digital signature embedded\n📱 QR code included for verification\n🌐 Blockchain hash recorded\n\nCertificate includes:\n• Official government seal\n• Veterinarian digital signature\n• QR code for instant verification\n• Watermarked security features\n• Multi-language support\n\nFile size: 2.3 MB\nValid for: Government, Insurance, Export`);
    }

    viewCertificate(requestId) {
        alert(`👁️ VIEWING CERTIFICATE\n\nCertification Request: ${requestId}\n\n✅ Status: Approved\n📋 Full certificate details displayed\n🔍 All verification steps completed\n📱 QR code active and scannable\n\nCertificate can now be:\n• Downloaded as PDF\n• Shared with buyers\n• Used for insurance\n• Submitted for subsidies`);
    }

    // ======================
    // UTILITY FUNCTIONS
    // ======================

    showSection(sectionId) {
        console.log('Showing section:', sectionId);
        
        // Hide all dashboard sections
        const dashboardSections = document.querySelectorAll('.dashboard-section');
        dashboardSections.forEach(section => {
            section.classList.remove('active');
        });

        // Hide all sections first
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.add('hidden');
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.remove('hidden');
            targetSection.classList.add('active');
            console.log('Section shown:', sectionId);
        } else {
            console.error('Section not found:', sectionId);
        }
    }

    goBackToDashboard() {
        console.log('Going back to dashboard');
        
        // Hide all sections
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.add('hidden');
            section.classList.remove('active');
        });

        // Show current role dashboard
        this.showRoleDashboard();
    }

    toggleNotifications() {
        alert('🔔 NOTIFICATIONS CENTER\n\n📢 Recent Alerts:\n\n🌧️ Heavy rainfall warning for your region\n   Priority: URGENT | 2 hours ago\n\n💰 Milk prices increased by 8%\n   Priority: HIGH | Yesterday\n\n📋 New digital ID registration open\n   Priority: MEDIUM | 2 days ago\n\n🩺 Certificate renewal due in 30 days\n   Priority: MEDIUM | 3 days ago\n\n📅 Scheduled appointment reminder\n   Priority: LOW | Dr. Priya Sharma tomorrow 2PM\n\nManage notification preferences in Settings.');
    }

    logout() {
        console.log('Logging out');
        this.currentUser = null;
        this.currentRole = null;
        this.showLoginScreen();
    }
}

// Global app instance
let appInstance;

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing Multi-Role AgriBreed App...');
    appInstance = new AgriBreedMultiRoleApp();
    
    // Make globally accessible
    window.appInstance = appInstance;
    window.app = appInstance; // For backward compatibility
});

// Global functions for onclick handlers
window.openCameraScanner = () => appInstance.openCameraScanner();
window.showDigitalCertificates = () => appInstance.showDigitalCertificates();
window.openMarketplaceSell = () => appInstance.openMarketplaceSell();
window.showNewsAlerts = () => appInstance.showNewsAlerts();
window.findVeterinarian = () => appInstance.findVeterinarian();
window.startVideoConference = () => appInstance.startVideoConference();
window.endVideoCall = () => appInstance.endVideoCall();
window.issueCertificate = () => appInstance.issueCertificate();
window.closeCertificateIssue = () => appInstance.closeCertificateIssue();
window.generateCertificate = () => appInstance.generateCertificate();
window.reviewDocumentation = () => appInstance.reviewDocumentation();
window.showPendingApprovals = () => appInstance.showPendingApprovals();
window.searchAnimals = () => appInstance.searchAnimals();
window.filterByBreed = () => appInstance.filterByBreed();
window.filterByLocation = () => appInstance.filterByLocation();
window.filterByPrice = () => appInstance.filterByPrice();
window.capturePhoto = () => appInstance.capturePhoto();
window.uploadFromGallery = () => appInstance.uploadFromGallery();
window.saveAnimalRecord = () => appInstance.saveAnimalRecord();
window.shareResult = () => appInstance.shareResult();
window.goBackToDashboard = () => appInstance.goBackToDashboard();
window.closeAnimalDetail = () => appInstance.closeAnimalDetail();