// Bilingual site copy sourced from Pure_Canada_Foundation_Bilingual_Content.docx
const content = {
  en: {
    dir: "ltr",
    brand: "Pure Canada Foundation",
    nav: {
      home: "Home",
      programs: "Programs",
      fundraising: "Fundraising",
      impactStories: "Impact Stories",
      about: "About",
      events: "Events",
      gallery: "Gallery",
      contact: "Contact",
    },
    donate: "Donate Now",
    langSwitch: { label: "عربي", aria: "Switch to Arabic" },
    hero: {
      eyebrow: "Pure Canada Foundation",
      title: "Connecting Canada to Global Impact",
      description:
        "A Canadian nonprofit organization dedicated to advancing education, strengthening healthcare systems, and protecting vulnerable children affected by conflict and displacement. Rooted in Canadian values of compassion, inclusion, and service.",
      ctaPrimary: "Our Programs",
      ctaSecondary: "Get Involved",
    },
    impact: {
      title: "Our Impact",
      lede: "Every day, Pure Canada Foundation transforms lives through direct action and sustainable partnerships.",
      items: [
        {
          title: "Education First",
          desc: "Restoring access to learning and creating pathways to opportunity",
        },
        {
          title: "Healthcare Strengthening",
          desc: "Building capacity through medical education and hospital support",
        },
        {
          title: "Child Protection",
          desc: "Providing safe spaces and comprehensive support for orphaned children",
        },
        {
          title: "Community Partnership",
          desc: "Working with trusted local organizations to ensure sustainable, locally-led solutions",
        },
      ],
    },
    programs: {
      title: "Our Core Programs",
      lede: "Integrated programs designed to address urgent humanitarian needs while building long-term capacity",
      whatWeDo: "What We Do",
      items: [
        {
          title: "Education & Learning",
          intro:
            "Education is the cornerstone of recovery and empowerment. When conflict disrupts learning, entire generations risk losing their future.",
          bullets: [
            "Rebuilding and restoring educational infrastructure in conflict-affected regions",
            "Boarding education programs for orphaned children in Syria",
            "English language training for healthcare workers in Syria",
            "Planned English language and learning support for newcomers in Canada",
          ],
        },
        {
          title: "Medical Education & Capacity Building",
          intro:
            "Strong healthcare systems depend on skilled, well-trained professionals. We invest in medical education and workforce development to build sustainable healthcare capacity.",
          bullets: [
            "English language training for healthcare professionals",
            "Specialized training in radiology and women's health",
            "Infection control and nursing standards improvement programs",
            "Public health education and professional mentorship",
          ],
        },
        {
          title: "Orphan Care & Child Protection",
          intro:
            "Children who have lost family support are among the most vulnerable. Our orphan-focused programs emphasize protection, education, and dignity, ensuring every child has the opportunity to thrive.",
          bullets: [
            "Boarding schools providing safe, structured learning environments",
            "Educational and psychosocial support services",
            "Community-based child-focused initiatives and events",
            "Partnership with trusted local organizations for accountability",
          ],
        },
        {
          title: "Hospital & Healthcare Support",
          intro:
            "Hospitals and medical facilities in conflict-affected areas face extraordinary challenges. We support these critical institutions by strengthening infrastructure, improving systems, and building capacity.",
          bullets: [
            "Developing and upgrading radiology departments",
            "Improving sterilization, infection control, and nursing systems",
            "Supporting equipment needs and departmental rehabilitation",
            "Providing technical training and operational guidance",
          ],
        },
      ],
    },
    about: {
      title: "Who We Are",
      intro:
        "A nonprofit organization incorporated in Canada, operating exclusively for charitable, humanitarian, and educational purposes.",
      vision: {
        title: "Our Vision",
        text: "A world where communities affected by conflict have equitable access to education, healthcare, and opportunity—and where Canada plays a meaningful role in advancing global humanitarian impact.",
      },
      mission: {
        title: "Our Mission",
        text: "To rebuild lives and restore hope through education, medical education, orphan care, and hospital support, while strengthening communities in Canada and internationally.",
      },
      valuesTitle: "Our Values",
      values: [
        { title: "Human Dignity", desc: "Every individual deserves safety, respect, and opportunity" },
        { title: "Education for Empowerment", desc: "Knowledge as the foundation for resilience" },
        { title: "Integrity & Accountability", desc: "Transparent and responsible stewardship" },
        { title: "Partnership", desc: "Community-led and collaborative action" },
        { title: "Sustainability", desc: "Long-term impact over short-term relief" },
      ],
    },
    events: {
      title: "Meetings, Events & Community Engagement",
      lede: "Join us for meetings, educational sessions, and community events to engage with our mission.",
      badge: "Past Event",
      item: {
        title: "General Meeting",
        dateLabel: "Date:",
        dateValue: "Saturday, October 4, 2025",
        timeLabel: "Time:",
        timeValue: "11:00 AM – 12:00 PM (EST)",
        formatLabel: "Format:",
        formatValue: "Online (Google Meet)",
        description:
          "This meeting provided an opportunity for members, volunteers, and partners to come together, discuss our ongoing programs, and explore ways to strengthen our impact.",
      },
    },
    gallery: {
      title: "Our Work in Action",
      lede: "A glimpse into the daily efforts of our team and volunteers on the ground — delivering aid, distributing supplies, and supporting families in need.",
      items: [
        {
          caption: "Our field team unloading relief supplies for distribution to local families.",
        },
        {
          caption: "Handing out aid packages directly from our delivery truck.",
        },
        {
          caption: "Carrying essential supplies to families who need them most.",
        },
        {
          caption: "Reaching neighborhoods street by street with essential aid.",
        },
        {
          caption: "Hand-delivering care packages to our community partners.",
        },
        {
          caption: "Partnering with local shops to prepare school supply kits for children.",
        },
        {
          caption: "Preparing backpacks and stationery ahead of the school year.",
        },
        {
          caption: "Distributing backpacks and school supplies to children at a community event.",
        },
      ],
    },
    fundraising: {
      title: "Fundraising Campaigns",
      lede: "Support transformative educational initiatives that build a healthier, more skilled world",
      campaigns: [
        {
          id: "icrf-scholarship",
          image: "/images/icrf-radiology.jpg",
          title: "ICRF Scholarship Fund",
          location: "International",
          tagline: "Train the next generation of radiologists",
          description: "Support emerging-market radiologists in mastering advanced imaging skills",
          badge: "ACTIVE",
          
          // Funding tracking (admin can update these)
          goal: 1200,
          collected: 600,
          currency: "USD",
          studentGoal: 10,
          studentsSupported: 5,
          
          details: "The International Certificate in Radiology Fundamentals (ICRF) is an accredited online program from the University of British Columbia designed for radiologist trainees in emerging nations. This 44-week comprehensive program covers 8 specialized units including physics, MSK imaging, abdominal radiology, neuroradiology, cardiothoracic imaging, obstetric/gynecological imaging, pediatric radiology, and intervention techniques.",
          impact: "Your contribution directly enables talented radiology professionals to complete rigorous training and return to their communities with advanced diagnostic capabilities, improving patient care across the region.",
          keyPoints: [
            "Accredited by University of British Columbia (certified annually since 2021)",
            "Online learning via Moodle with recorded lectures and interactive sessions",
            "Mentorship from experienced radiologists globally",
            "Professional certificate recognized internationally",
            "Target cohort: 2026 course (February–December)"
          ],
          donationLink: "https://www.zeffy.com/en-CA/donation-form/donate-to-change-lives-24516"
        },
        {
          id: "computer-education",
          image: "/images/computer-education.jpg",
          title: "Computer Education Initiative",
          location: "International",
          tagline: "Empower 200 children with digital skills",
          description: "Provide comprehensive computer education including Microsoft and AI fundamentals to 200 children",
          badge: "NEW",
          
          // Funding tracking (admin can update these)
          goal: 35000,
          collected: 0,
          currency: "USD",
          studentGoal: 200,
          studentsSupported: 0,
          
          details: "This comprehensive computer education program aims to teach 200 children essential digital literacy, Microsoft Office applications, and foundational artificial intelligence concepts. The program requires complete infrastructure setup including a dedicated learning space, computers, desks, chairs, and learning materials to ensure a productive learning environment.",
          impact: "Your contribution directly enables children in underserved communities to gain critical digital skills that will prepare them for future educational and career opportunities in the technology-driven world.",
          keyPoints: [
            "Comprehensive curriculum: Basic computer literacy, Microsoft Office, and AI fundamentals",
            "Complete infrastructure: Learning space, computers, desks, and chairs",
            "Target: 200 children from 1 learning center",
            "Hands-on, practical learning approach",
            "Sustainable program model with ongoing support"
          ],
          donationLink: "https://www.zeffy.com/en-CA/donation-form/donate-to-change-lives-24516"
        },
        {
          id: "aleppo-university-hospital",
          image: "/images/aleppo-hospital.jpg",
          title: "Aleppo University Hospital Support",
          location: "Syria",
          tagline: "Strengthen medical education and healthcare delivery",
          description: "Support teaching facilities, lecture halls, and essential medical devices at Aleppo University Hospital",
          badge: "NEW",
          
          // Funding tracking (admin can update these)
          goal: 5000,
          collected: 0,
          currency: "USD",
          
          details: "Aleppo University Hospital (مشفى حلب الجامعي) is a critical medical institution serving the Aleppo region, providing both patient care and medical education to the next generation of healthcare professionals. This initiative focuses on enhancing the hospital's teaching infrastructure, lecture halls for medical education, and procurement of essential modern medical devices to improve both education quality and patient outcomes.",
          impact: "Your contribution strengthens medical education and healthcare delivery in Syria, enabling the hospital to train skilled physicians and provide better diagnostic and treatment capabilities to patients in the region.",
          keyPoints: [
            "Support for teaching infrastructure and lecture halls",
            "Procurement of modern medical diagnostic and treatment devices",
            "Enhanced medical education facilities for trainees",
            "Improved patient care capabilities",
            "Sustainable healthcare workforce development",
            "Direct impact on regional healthcare quality"
          ],
          donationLink: "https://www.zeffy.com/en-CA/donation-form/donate-to-change-lives-24516"
        },
        {
          id: "building-reconstruction",
          image: "/images/building-reconstruction.jpg",
          title: "Building Reconstruction & Rehabilitation",
          location: "Syria",
          tagline: "Rebuild communities and restore hope",
          description: "Support rehabilitation and reconstruction of destroyed and damaged buildings to restore homes and community infrastructure",
          badge: "URGENT",
          
          // Funding tracking (admin can update these)
          goal: 100000,
          collected: 0,
          currency: "USD",
          
          details: "Across Syria, countless communities face the humanitarian challenge of destroyed and damaged buildings. This comprehensive reconstruction initiative focuses on rehabilitating residential structures, community centers, and essential infrastructure damaged during conflict. The program prioritizes restoring homes for families, rebuilding schools and healthcare facilities, and reconstructing public spaces that serve as the foundation for community recovery and social cohesion.",
          impact: "Your contribution directly enables the rebuilding of homes, restoring dignity and security for displaced families, and reconstructing the community infrastructure necessary for sustainable recovery, education access, and economic revitalization.",
          keyPoints: [
            "Residential building rehabilitation and reconstruction",
            "Community center and public space restoration",
            "School and healthcare facility reconstruction",
            "Infrastructure repair and modernization",
            "Employment generation through reconstruction projects",
            "Long-term community stability and recovery",
            "Support for displaced families to return home"
          ],
          donationLink: "https://www.zeffy.com/en-CA/donation-form/donate-to-change-lives-24516"
        }
      ]
    },
    impactStories: {
      title: "Impact Stories",
      lede: "Real change happening on the ground",
      stories: [
        {
          id: "aleppo-medical-course",
          image: "/images/aleppo-course-1.jpg",
          images: [
            "/images/aleppo-course-1.jpg",
            "/images/aleppo-course-2.jpg",
            "/images/aleppo-course-3.jpg",
            "/images/aleppo-course-4.jpg"
          ],
          title: "Advanced Medical Training at Aleppo University",
          location: "Aleppo, Syria",
          badge: "✓ COMPLETED",
          description: "Comprehensive medical education program delivering advanced clinical training and professional development to doctors and healthcare professionals in Aleppo.",
          highlights: [
            "Intensive clinical skills workshop for practicing physicians",
            "Advanced diagnostic and treatment protocols",
            "Hands-on training with modern medical equipment",
            "Professional certification for participants",
            "Strengthened capacity of local healthcare workforce"
          ]
        },
        {
          id: "aleppo-hospital-renovation",
          image: "/images/aleppo-hospital-1.jpg",
          images: [
            "/images/aleppo-hospital-1.jpg",
            "/images/aleppo-hospital-2.jpg",
            "/images/aleppo-hospital-3.jpg",
            "/images/aleppo-hospital-4.jpg",
            "/images/aleppo-hospital-5.jpg",
            "/images/aleppo-hospital-6.jpg",
            "/images/aleppo-hospital-7.jpg",
            "/images/aleppo-hospital-8.jpg"
          ],
          title: "Rehabilitation & Restoration of Aleppo University Hospital Facilities",
          location: "Aleppo, Syria",
          badge: "✓ COMPLETED",
          description: "Comprehensive restoration and rehabilitation of scientific halls and teaching facilities at Aleppo University Hospital, including modern infrastructure upgrades and educational space improvements.",
          highlights: [
            "Restoration of scientific lecture halls and teaching spaces",
            "Modern classroom infrastructure with multimedia capabilities",
            "Improved lighting, climate control, and acoustics",
            "Professional meeting and seminar rooms",
            "Enhanced medical education facilities for trainees",
            "Restored dignity to medical teaching institutions",
            "Foundation for sustainable healthcare education"
          ]
        }
      ]
    },
    contact: {
      title: "Get in Touch",
      lede: "We welcome inquiries from volunteers, partners, donors, and community members.",
      email: { label: "Email", value: "info@purecanada.org" },
    },
    footer: {
      about:
        "Pure Canada Foundation is a registered nonprofit organization in Canada, operating exclusively for charitable, humanitarian, and educational purposes.",
      copyright: "© {year} Pure Canada Foundation. All rights reserved.",
    },
  },

  ar: {
    dir: "rtl",
    brand: "مؤسسة بيور كندا",
    nav: {
      home: "الرئيسية",
      programs: "البرامج",
      fundraising: "حملات التبرع",
      impactStories: "قصص التأثير",
      about: "من نحن",
      events: "الفعاليات",
      gallery: "معرض الصور",
      contact: "اتصل بنا",
    },
    donate: "تبرع الآن",
    langSwitch: { label: "EN", aria: "التبديل إلى الإنجليزية" },
    hero: {
      eyebrow: "مؤسسة بيور كندا",
      title: "ربط كندا بالتأثير العالمي",
      description:
        "منظمة كندية غير ربحية مكرسة لتطوير التعليم، وتعزيز أنظمة الرعاية الصحية، وحماية الأطفال الضعفاء المتأثرين بالصراع والنزوح. متجذرة في القيم الكندية للرحمة والشمول والخدمة.",
      ctaPrimary: "برامجنا",
      ctaSecondary: "انضم إلينا",
    },
    impact: {
      title: "تأثيرنا",
      lede: "كل يوم، تحول مؤسسة بيور كندا الأرواح من خلال العمل المباشر والشراكات المستدامة.",
      items: [
        {
          title: "التعليم أولاً",
          desc: "استعادة الوصول إلى التعلم وخلق مسارات للفرص",
        },
        {
          title: "تعزيز الرعاية الصحية",
          desc: "بناء القدرات من خلال التعليم الطبي ودعم المستشفيات",
        },
        {
          title: "حماية الأطفال",
          desc: "توفير مساحات آمنة ودعم شامل للأطفال الأيتام",
        },
        {
          title: "الشراكة المجتمعية",
          desc: "العمل مع المنظمات المحلية الموثوقة لضمان حلول مستدامة يقودها المجتمع المحلي",
        },
      ],
    },
    programs: {
      title: "برامجنا الأساسية",
      lede: "برامج متكاملة مصممة لمعالجة الاحتياجات الإنسانية العاجلة مع بناء القدرات طويلة الأجل",
      whatWeDo: "ما نفعله",
      items: [
        {
          title: "التعليم والتعلم",
          intro:
            "التعليم هو حجر الأساس للتعافي والتمكين. عندما يعطل الصراع التعلم، تخاطر أجيال كاملة بفقدان مستقبلها.",
          bullets: [
            "إعادة بناء واستعادة البنية التحتية التعليمية في المناطق المتأثرة بالصراع",
            "برامج التعليم الداخلي للأطفال الأيتام في سوريا",
            "تدريب اللغة الإنجليزية للعاملين في مجال الرعاية الصحية في سوريا",
            "دعم اللغة الإنجليزية والتعلم المخطط للوافدين الجدد في كندا",
          ],
        },
        {
          title: "التعليم الطبي وبناء القدرات",
          intro:
            "تعتمد أنظمة الرعاية الصحية القوية على المهنيين المهرة والمدربين تدريباً جيداً. نستثمر في التعليم الطبي وتطوير القوى العاملة لبناء قدرات صحية مستدامة.",
          bullets: [
            "تدريب اللغة الإنجليزية للمهنيين الصحيين",
            "تدريب متخصص في الأشعة وصحة المرأة",
            "برامج تحسين مكافحة العدوى ومعايير التمريض",
            "التعليم الصحي العام والإرشاد المهني",
          ],
        },
        {
          title: "رعاية الأيتام وحماية الأطفال",
          intro:
            "الأطفال الذين فقدوا دعم الأسرة هم من بين الأكثر ضعفاً. تركز برامجنا الموجهة للأيتام على الحماية والتعليم والكرامة، مما يضمن لكل طفل فرصة للازدهار.",
          bullets: [
            "مدارس داخلية توفر بيئات تعليمية آمنة ومنظمة",
            "خدمات الدعم التعليمي والنفسي الاجتماعي",
            "مبادرات وفعاليات تركز على الأطفال قائمة على المجتمع",
            "الشراكة مع المنظمات المحلية الموثوقة للمساءلة",
          ],
        },
        {
          title: "دعم المستشفيات والرعاية الصحية",
          intro:
            "تواجه المستشفيات والمرافق الطبية في المناطق المتأثرة بالصراع تحديات استثنائية. ندعم هذه المؤسسات الحرجة من خلال تعزيز البنية التحتية وتحسين الأنظمة وبناء القدرات.",
          bullets: [
            "تطوير وترقية أقسام الأشعة",
            "تحسين أنظمة التعقيم ومكافحة العدوى والتمريض",
            "دعم احتياجات المعدات وإعادة تأهيل الأقسام",
            "توفير التدريب التقني والإرشاد التشغيلي",
          ],
        },
      ],
    },
    about: {
      title: "من نحن",
      intro: "منظمة غير ربحية مسجلة في كندا، تعمل حصرياً للأغراض الخيرية والإنسانية والتعليمية.",
      vision: {
        title: "رؤيتنا",
        text: "عالم حيث المجتمعات المتأثرة بالصراع لديها وصول عادل إلى التعليم والرعاية الصحية والفرص—وحيث تلعب كندا دوراً مهماً في تعزيز التأثير الإنساني العالمي.",
      },
      mission: {
        title: "مهمتنا",
        text: "إعادة بناء الأرواح واستعادة الأمل من خلال التعليم والتعليم الطبي ورعاية الأيتام ودعم المستشفيات، مع تعزيز المجتمعات في كندا ودولياً.",
      },
      valuesTitle: "قيمنا",
      values: [
        { title: "الكرامة الإنسانية", desc: "كل فرد يستحق الأمان والاحترام والفرصة" },
        { title: "التعليم للتمكين", desc: "المعرفة كأساس للصمود" },
        { title: "النزاهة والمساءلة", desc: "الإشراف الشفاف والمسؤول" },
        { title: "الشراكة", desc: "العمل المجتمعي القيادي والتعاوني" },
        { title: "الاستدامة", desc: "التأثير طويل الأجل على الإغاثة قصيرة الأجل" },
      ],
    },
    events: {
      title: "الاجتماعات والفعاليات والمشاركة المجتمعية",
      lede: "انضم إلينا في الاجتماعات والدورات التعليمية والفعاليات المجتمعية للانخراط في مهمتنا.",
      badge: "فعالية سابقة",
      item: {
        title: "اجتماع عام",
        dateLabel: "التاريخ:",
        dateValue: "السبت، 4 أكتوبر 2025",
        timeLabel: "الوقت:",
        timeValue: "11:00 صباحاً – 12:00 ظهراً (توقيت شرق أمريكا)",
        formatLabel: "الشكل:",
        formatValue: "عبر الإنترنت (Google Meet)",
        description:
          "وفر هذا الاجتماع فرصة للأعضاء والمتطوعين والشركاء للالتقاء ومناقشة برامجنا الجارية واستكشاف سبل تعزيز تأثيرنا.",
      },
    },
    gallery: {
      title: "عملنا على أرض الواقع",
      lede: "لمحة عن الجهود اليومية لفريقنا ومتطوعينا على الأرض ـ في توصيل المساعدات وتوزيع المستلزمات ودعم العائلات المحتاجة.",
      items: [
        {
          caption: "فريقنا الميداني يفرغ مواد الإغاثة لتوزيعها على العائلات المحلية.",
        },
        {
          caption: "توزيع حزم المساعدات مباشرة من شاحنة التوصيل.",
        },
        {
          caption: "حمل المستلزمات الأساسية للعائلات الأكثر احتياجاً.",
        },
        {
          caption: "الوصول إلى الأحياء حياً تلو الآخر بالمساعدات الأساسية.",
        },
        {
          caption: "تسليم الطرود يداً بيد لشركائنا في المجتمع.",
        },
        {
          caption: "التعاون مع المتاجر المحلية لتجهيز حقائب اللوازم المدرسية للأطفال.",
        },
        {
          caption: "تجهيز الحقائب المدرسية والقرطاسية استعداداً للعام الدراسي.",
        },
        {
          caption: "توزيع الحقائب المدرسية والقرطاسية على الأطفال في فعالية مجتمعية.",
        },
      ],
    },
    fundraising: {
      title: "حملات التبرع",
      lede: "دعم المبادرات التعليمية التحويلية التي تبني عالماً أكثر صحة ومهارة",
      campaigns: [
        {
          id: "icrf-scholarship",
          image: "/images/icrf-radiology.jpg",
          title: "صندوق منح الشهادة الدولية في أساسيات الأشعة",
          location: "دولي",
          tagline: "تدريب الجيل القادم من أطباء الأشعة",
          description: "دعم أطباء الأشعة من الدول الناشئة في إتقان مهارات التصوير المتقدمة",
          badge: "ACTIVE",
          
          // تتبع التمويل (يمكن للمسؤول تحديث هذه القيم)
          goal: 1200,
          collected: 600,
          currency: "USD",
          studentGoal: 10,
          studentsSupported: 5,
          
          details: "الشهادة الدولية في أساسيات الأشعة (ICRF) هي برنامج معتمد عبر الإنترنت من جامعة بريتيش كولومبيا مصمم لمتدربي الأشعة في الدول الناشئة. يغطي هذا البرنامج الشامل الذي يستغرق 44 أسبوعاً 8 وحدات متخصصة تشمل الفيزياء والتصوير العضلي الهيكلي والأشعة البطنية والأشعة العصبية والتصوير القلبي الصدري والتصوير النسائي وطب الأطفال والتدخلات الإشعاعية.",
          impact: "يذهب تبرعك مباشرة لتمكين محترفي الأشعة الموهوبين من إكمال برنامج تدريب صارم والعودة إلى مجتمعاتهم بقدرات تشخيصية متقدمة، مما يحسن الرعاية الصحية في المنطقة.",
          keyPoints: [
            "معتمد من جامعة بريتيش كولومبيا (معتمد سنوياً منذ 2021)",
            "التعلم عبر الإنترنت عبر Moodle مع محاضرات مسجلة وجلسات تفاعلية",
            "التوجيه من أطباء الأشعة ذوي الخبرة على مستوى العالم",
            "شهادة مهنية معترف بها دولياً",
            "الفئة المستهدفة: دورة 2026 (فبراير–ديسمبر)"
          ],
          donationLink: "https://www.zeffy.com/en-CA/donation-form/donate-to-change-lives-24516"
        },
        {
          id: "computer-education",
          image: "/images/computer-education.jpg",
          title: "مبادرة تعليم الحاسوب",
          location: "دولي",
          tagline: "تمكين 200 طفل بمهارات رقمية",
          description: "توفير تعليم حاسوب شامل يشمل تطبيقات مايكروسوفت والمفاهيم الأساسية للذكاء الاصطناعي لـ 200 طفل",
          badge: "NEW",
          
          // تتبع التمويل (يمكن للمسؤول تحديث هذه القيم)
          goal: 35000,
          collected: 0,
          currency: "USD",
          studentGoal: 200,
          studentsSupported: 0,
          
          details: "يهدف هذا البرنامج الشامل لتعليم الحاسوب إلى تعليم 200 طفل الثقافة الرقمية الأساسية وتطبيقات مايكروسوفت أوفيس والمفاهيم الأساسية للذكاء الاصطناعي. يتطلب البرنامج إعداد بنية تحتية كاملة تشمل مساحة تعليمية مخصصة وأجهزة حاسوب وأثاث (مكاتب وكراسي) ومواد تعليمية لضمان بيئة تعليمية منتجة.",
          impact: "يساهم تبرعك بشكل مباشر في تمكين الأطفال في المجتمعات المحرومة بمهارات رقمية حيوية تحضرهم للفرص التعليمية والوظيفية المستقبلية في عالم يعتمد على التكنولوجيا.",
          keyPoints: [
            "منهج شامل: محو الأمية الحاسوبية الأساسية، مايكروسوفت أوفيس، ومبادئ الذكاء الاصطناعي",
            "بنية تحتية كاملة: مساحة تعليمية وأجهزة حاسوب ومكاتب وكراسي",
            "الهدف: 200 طفل من مركز تعليمي واحد",
            "نهج عملي وتطبيقي للتعلم",
            "نموذج برنامج مستدام مع دعم مستمر"
          ],
          donationLink: "https://www.zeffy.com/en-CA/donation-form/donate-to-change-lives-24516"
        }
      ]
    },
    impactStories: {
      title: "قصص التأثير",
      lede: "التغيير الحقيقي يحدث على أرض الواقع",
      stories: [
        {
          id: "aleppo-medical-course",
          image: "/images/aleppo-course-1.jpg",
          images: [
            "/images/aleppo-course-1.jpg",
            "/images/aleppo-course-2.jpg",
            "/images/aleppo-course-3.jpg",
            "/images/aleppo-course-4.jpg"
          ],
          title: "برنامج التدريب الطبي المتقدم بجامعة حلب",
          location: "حلب، سوريا",
          badge: "✓ مكتمل",
          description: "برنامج تعليم طبي شامل يقدم تدريباً سريرياً متقدماً وتطويراً مهنياً للأطباء والمهنيين الصحيين في حلب.",
          highlights: [
            "ورشة عمل مكثفة في المهارات السريرية للأطباء الممارسين",
            "بروتوكولات تشخيصية وعلاجية متقدمة",
            "تدريب عملي باستخدام معدات طبية حديثة",
            "شهادة مهنية للمشاركين",
            "تعزيز القدرات المهنية للعاملين في القطاع الصحي المحلي"
          ]
        },
        {
          id: "aleppo-hospital-renovation",
          image: "/images/aleppo-hospital-1.jpg",
          images: [
            "/images/aleppo-hospital-1.jpg",
            "/images/aleppo-hospital-2.jpg",
            "/images/aleppo-hospital-3.jpg",
            "/images/aleppo-hospital-4.jpg",
            "/images/aleppo-hospital-5.jpg",
            "/images/aleppo-hospital-6.jpg",
            "/images/aleppo-hospital-7.jpg",
            "/images/aleppo-hospital-8.jpg"
          ],
          title: "إعادة تأهيل واستعادة مرافق مشفى جامعة حلب",
          location: "حلب، سوريا",
          badge: "✓ مكتمل",
          description: "إعادة تأهيل وترميم شاملة للقاعات العلمية ومرافق التدريس في مشفى جامعة حلب، بما في ذلك تحديثات البنية التحتية الحديثة وتحسينات المساحات التعليمية.",
          highlights: [
            "استعادة القاعات العلمية والمساحات التدريسية",
            "بنية تحتية حديثة للفصول الدراسية مع إمكانيات الوسائط المتعددة",
            "تحسين الإضاءة والتحكم بالمناخ والصوتيات",
            "قاعات احترافية للاجتماعات والندوات العلمية",
            "تعزيز مرافق التعليم الطبي للمتدربين",
            "استعادة كرامة المؤسسات الطبية التعليمية",
            "أساس للتعليم الطبي المستدام"
          ]
        }
      ]
    },
    contact: {
      title: "تواصل معنا",
      lede: "نرحب بالاستفسارات من المتطوعين والشركاء والمانحين وأعضاء المجتمع.",
      email: { label: "البريد الإلكتروني", value: "info@purecanada.org" },
    },
    footer: {
      about: "مؤسسة بيور كندا هي منظمة غير ربحية مسجلة في كندا، تعمل حصرياً للأغراض الخيرية والإنسانية والتعليمية.",
      copyright: "© {year} مؤسسة بيور كندا. جميع الحقوق محفوظة.",
    },
  },
};

export default content;
