export const categories = [
  "All",
  "Full-Stack",
  "Backend & APIs",
  "Frontend UI",
  "Edge AI & ML"
];

export const projects = [
  {
    id: 1,
    category: "Full-Stack",
    title: "UDOM SSO 2026 Ecosystem",
    shortDescription: "Enterprise microservices Single Sign-On for UDOM. 6 interconnected services with JWT/OAuth 2.0 and automated identity sync.",
    description: "Enterprise microservices Single Sign-On for UDOM. 6 interconnected services with JWT/OAuth 2.0 and automated identity sync.",
    fullDescription: "Architected a high-availability microservices identity ecosystem for the University of Dodoma. Features automated student sync from academic databases, JWT/OAuth 2.0 token security, real-time Server-Sent Events (SSE) single logout across all student modules, and dynamic fee computation rules.",
    tags: ["Node.js", "Express", "React", "PostgreSQL", "JWT", "OAuth2"],
    features: [
      "Microservices Architecture (Auth, Student, Finance, Admin, Audit, Notification)",
      "Real-time Server-Sent Events (SSE) Global Logout Broadcast",
      "Dynamic Fee Engine & OAuth2 Token Validation",
      "PostgreSQL Database with automated schema migrations"
    ],
    codeSnippet: `// Express.js OAuth 2.0 SSE Token Revocation Broadcast
app.post('/api/auth/logout-all', verifyJWT, async (req, res) => {
  const { userId } = req.user;
  await redisClient.sadd(\`revoked_users\`, userId);
  sseClients.broadcast(userId, { event: 'GLOBAL_LOGOUT', timestamp: Date.now() });
  return res.json({ status: 'SUCCESS', message: 'Terminated sessions across all 6 microservices' });
});`,
    image: "assets/sso_preview.png",
    badge: "FYP 2026",
    badgeColor: "blue",
    codeLink: "https://github.com/echuwa/SSO_2026-showcase",
    liveLink: null,
    featured: true,
  },
  {
    id: 2,
    category: "Backend & APIs",
    title: "2Jem Apartments — Backend",
    description: "Production Django PMS powering jemapartments.co.tz. Multi-role RBAC (Manager, Receptionist, Cashier, Housekeeper), Celery auto-release of expired holds, PDF/Excel reporting, and cPanel deployment.",
    fullDescription: "Production Property Management System (PMS) backend built with Django 5 for 2Jem Apartments, Dodoma. Features custom role-based access control (RBAC) for 4 distinct staff tiers, automated hold-cancellation background jobs via Celery + Redis, financial reporting with PDF/Excel exports, and audit logging.",
    tags: ["Django 5", "Python", "Celery", "Redis", "MySQL"],
    features: [
      "Custom Multi-Tier Role Access (Manager, Cashier, Receptionist, Housekeeper)",
      "Celery + Redis Asynchronous Task Processing for Expired Holds",
      "Automated PDF & Excel Revenue Report Generators",
      "Deployed & Optimized on Live cPanel Production Environment"
    ],
    codeSnippet: `# Celery Background Task: Auto-Release Expired Room Holds
@shared_task
def auto_release_expired_holds():
    expired_time = timezone.now() - timedelta(minutes=30)
    holds = BookingHold.objects.filter(status='PENDING', created_at__lte=expired_time)
    count = holds.update(status='EXPIRED')
    logger.info(f"Released {count} expired room holds automatically.")
    return count`,
    image: "assets/jmerlin_be_preview.png",
    badge: "LIVE PRODUCTION",
    badgeColor: "green",
    codeLink: null,
    customCodeText: "View Architecture Specs",
    liveLink: "https://jemapartments.co.tz",
    featured: true,
  },
  {
    id: 3,
    category: "Frontend UI",
    title: "2Jem Apartments — Frontend",
    description: "Executive luxury UI for 2Jem PMS. 30+ Django templates, custom dark/light design system with Tailwind CSS, Swiper.js room sliders, SweetAlert2 modals, and fully responsive across all devices.",
    fullDescription: "Custom responsive executive interface for jemapartments.co.tz built with over 30 Django HTML5 templates and Tailwind CSS. Features dynamic room availability check widgets, touch-optimized Swiper.js gallery sliders, SweetAlert2 booking confirmations, and mobile-first glassmorphism design.",
    tags: ["Django Templates", "Tailwind CSS", "JavaScript", "Swiper.js"],
    features: [
      "30+ Fully Customized Production Frontend Templates",
      "Responsive Room Search & Instant Availability Widget",
      "Interactive Swiper.js Category & Gallery Sliders",
      "Optimized Mobile Touch UX & Quick Booking Drawer"
    ],
    codeSnippet: `<!-- Swiper.js Gallery Initialization for 2Jem Luxury Suites -->
<div className="swiper room-gallery-slider">
  <div className="swiper-wrapper">
    {% for photo in room.photos.all %}
      <div className="swiper-slide rounded-2xl overflow-hidden">
        <img src="{{ photo.image.url }}" alt="{{ room.title }}" className="w-full h-80 object-cover" />
      </div>
    {% endfor %}
  </div>
  <div className="swiper-pagination"></div>
</div>`,
    image: "assets/jmerlin_fe_preview.png",
    badge: "LIVE PRODUCTION",
    badgeColor: "green",
    codeLink: null,
    customCodeText: "View Architecture Specs",
    liveLink: "https://jemapartments.co.tz",
    featured: true,
  },
  {
    id: 4,
    category: "Backend & APIs",
    title: "J.Merlin School — Backend",
    description: "Full-featured Django REST API for John Merlin Secondary School. Modules: Admissions, Students, Exams, Master Sheets, Fee Collection, Attendance, PDF/Excel Reports, and Role-Based Access Control.",
    fullDescription: "Comprehensive school management REST API built with Django REST Framework. Handles student admissions, faculty workloads, exam master sheets, grade calculation based on NECTA standards, fee tracking, and automated PDF report card generation.",
    tags: ["Django", "DRF", "Docker", "PostgreSQL", "ReportLab"],
    features: [
      "Automated NECTA Grade Calculation & Master Sheet Generator",
      "Student Fee Ledgers & Invoice Generation",
      "Dockerized Setup with PostgreSQL Database",
      "ReportLab Automated PDF Report Card Generator"
    ],
    codeSnippet: `# NECTA Grade Calculation & Division Computation Engine
def calculate_necta_grade(marks):
    if marks >= 75: return ('A', 1, 'EXCELLENT')
    elif marks >= 65: return ('B', 2, 'VERY GOOD')
    elif marks >= 45: return ('C', 3, 'GOOD')
    elif marks >= 30: return ('D', 4, 'SATISFACTORY')
    else: return ('F', 5, 'FAIL')`,
    image: "assets/jmerlin_be_preview.png",
    badge: "School System",
    badgeColor: "purple",
    codeLink: "https://github.com/echuwa/jmerlin_backend-showcase",
    liveLink: null,
    featured: false,
  },
  {
    id: 5,
    category: "Frontend UI",
    title: "J.Merlin School — Frontend",
    description: "React 18 + Vite role-adaptive school dashboard. Animated KPI counters, spreadsheet-style master sheet for exam results, drag-and-drop timetable builder, and Tanzania O-Level grading system.",
    fullDescription: "Modern React 18 admin and teacher portal for John Merlin Secondary School. Includes interactive data tables for student records, Recharts graphical analytics for pass rates, drag-and-drop class scheduling, and role-adaptive sidebars.",
    tags: ["React 18", "Vite", "Tailwind", "Recharts", "Axios"],
    features: [
      "Spreadsheet-style Master Sheet for Rapid Marks Entry",
      "Interactive Graphical Analytics with Recharts",
      "Role-Adaptive Layout for Teachers vs Administrators",
      "Responsive Mobile-Friendly School Management Dashboard"
    ],
    codeSnippet: `// Recharts Exam Analytics Performance Chart
<ResponsiveContainer width="100%" height={300}>
  <BarChart data={academicAnalytics}>
    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
    <XAxis dataKey="subject" stroke="#64748b" />
    <YAxis stroke="#64748b" />
    <Tooltip content={<CustomTooltip />} />
    <Bar dataKey="passRate" fill="#4f9eff" radius={[6, 6, 0, 0]} />
  </BarChart>
</ResponsiveContainer>`,
    image: "assets/jmerlin_fe_preview.png",
    badge: "School System",
    badgeColor: "purple",
    codeLink: "https://github.com/echuwa/jmerlin_frontend-showcase",
    liveLink: null,
    featured: false,
  },
  {
    id: 6,
    category: "Edge AI & ML",
    title: "Edge AI Image Classifier",
    description: "On-device AI image recognition using MobileNetV2 + ONNX Runtime. Runs 100% offline on CPU in ~10ms. Top-5 predictions with confidence bars, LAN sharing, and a secure admin dashboard with IP tracking.",
    fullDescription: "High-performance Edge AI image classification system designed to operate completely offline in remote African infrastructure. Converts PyTorch MobileNetV2 to ONNX format, executing CPU inference in ~10 milliseconds with real-time confidence scores and IP audit logging.",
    tags: ["Python", "Flask", "ONNX", "MobileNetV2", "NumPy"],
    features: [
      "100% Offline CPU Inference (~10ms per image execution)",
      "PyTorch to ONNX Quantized Model Optimization",
      "Top-5 Class Predictions with Interactive Confidence Bars",
      "LAN Access & Admin Security Audit Panel"
    ],
    codeSnippet: `# ONNX Quantized Model Execution on CPU (~10ms)
session = ort.InferenceSession("mobilenet_v2_quant.onnx", providers=['CPUExecutionProvider'])
input_name = session.get_inputs()[0].name
output_name = session.get_outputs()[0].name

def predict_offline(img_tensor):
    outputs = session.run([output_name], {input_name: img_tensor})
    probabilities = scipy.special.softmax(outputs[0][0])
    return get_top5_classes(probabilities)`,
    image: "assets/edge_ai_preview.png",
    badge: "EDGE AI / ML",
    badgeColor: "orange",
    codeLink: "https://github.com/echuwa/edge-ai-image-classifier-showcase",
    liveLink: null,
    featured: true,
  },
  {
    id: 7,
    category: "Full-Stack",
    title: "Muungano Wetu AI",
    description: "Civic engagement platform & WhatsApp AI Business bot system with real-time analytics, quizzes, daily stories, channel distribution stats, and leaderboards.",
    fullDescription: "Interactive civic technology & conversational AI analytics platform. Integrates WhatsApp Business API and SMS messaging channels with daily story feeds, trivia quizzes, participant leaderboards, and administrative broadcast controls.",
    tags: ["React", "Django", "WhatsApp API", "SMS", "PostgreSQL"],
    features: [
      "WhatsApp & SMS Multi-Channel Broadcast Engine",
      "Real-Time System Overview & Engagement Analytics",
      "Interactive Quiz Modules & Gamified Leaderboard",
      "Bilingual Swahili & English Accessibility"
    ],
    codeSnippet: `// WhatsApp Business API Webhook Listener & Message Processor
@csrf_exempt
def whatsapp_webhook(request):
    if request.method == 'POST':
        payload = json.loads(request.body.decode('utf-8'))
        message_data = parse_incoming_wa_message(payload)
        response_text = ai_patriot_engine.generate_reply(message_data['text'])
        send_wa_template_message(to=message_data['from'], text=response_text)
        return HttpResponse("EVENT_RECEIVED", status=200)`,
    image: "assets/tanzania_preview.png",
    badge: "Civic AI Tech",
    badgeColor: "yellow",
    codeLink: "https://github.com/echuwa/Tanzania-showcase",
    liveLink: null,
    featured: true,
  }
];
