import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  EN: {
    translation: {
      "navbar": {
        "home": "Home",
        "about": "About",
        "services": "Services",
        "contact": "Contact Us"
      },
      "hero": {
        "subtitle": "Pushing high-level productivity by saving time & energy",
        "servicesBtn": "Our Services",
        "contactBtn": "Contact Us"
      },
      "divisions": {
        "oil": "Oil Logistics",
        "solar": "Solar Energy"
      },
      "about": {
        "title": "About Us",
        "p1": "PT. Cakrawala Sejahtera, established in 2011, is a private company engaged in the provision of IP-based radio communication devices, information technology services, maintenance and technical engineering, as well as system integration. We also operate across the logistics and energy sectors, offering integrated land-based solutions",
        "p2": "Our operations are supported by advanced technology and managed by experienced professionals to ensure efficiency, reliability, and high performance. Beyond our core services, we engage in onshore oil transport and manage solar energy operations, contributing to sustainable energy development and efficient power generation on land.",
        "p3": "At PT. Cakrawala Sejahtera, we strive to deliver superior services that meet and exceed our clients' expectations while upholding the highest standards of environmental responsibility."
      },
      "visionMission": {
        "visionTitle": "Our Vision",
        "visionDesc": "To be the leading integrated solution provider in technology, maritime logistics, and energy sectors, driving sustainable growth and innovation across Indonesia and beyond.",
        "missionTitle": "Our Mission",
        "missionDesc": "To deliver reliable IT and communication systems, provide efficient maritime and land transport services, and develop sustainable energy operations while consistently exceeding client expectations through professional excellence."
      },
      "coreValues": {
        "mainTitle": "Our Core Values",
        "safety": {
          "title": "Safety First",
          "desc": "Empowering communities with our commitment to safety in every operation."
        },
        "reliability": {
          "title": "Reliability",
          "desc": "We uphold our commitment to delivering services with consistency, dependability, and professionalism."
        },
        "satisfaction": {
          "title": "Customer Satisfaction",
          "desc": "We strive to understand and exceed the expectations of our clients by providing tailored solutions and exceptional service."
        },
        "innovation": {
          "title": "Innovation",
          "desc": "We continuously seek innovative technologies and approaches to enhance efficiency, sustainability, and competitiveness."
        },
        "environment": {
          "title": "Environmental Responsibility",
          "desc": "We are dedicated to minimizing our environmental footprint through responsible practices and compliance with regulations."
        }
      },
      "whyUsHome": {
        "title1": "Why Cakrawala Sejahtera Is the ",
        "titleHighlight": "Smart Choice",
        "title2": " for Sustainable Growth",
        "desc": "We don't just deliver services; we partner with you to build a resilient and eco-conscious future for your business.",
        "cards": {
          "expertise": {
            "title": "Proven Expertise",
            "desc": "Years of experience delivering reliable logistics and renewable energy solutions tailored to your industry."
          },
          "sustainability": {
            "title": "Sustainable Focus",
            "desc": "We integrate eco-friendly practices to minimize environmental footprint and drive long-term sustainable growth."
          },
          "safety": {
            "title": "Uncompromising Safety",
            "desc": "Stringent safety protocols ensure zero-harm operations across all our land, sea, and energy projects."
          },
          "efficiency": {
            "title": "Innovative Efficiency",
            "desc": "Leveraging the latest technologies to optimize supply chains and maximize energy output."
          }
        }
      },
      "services": {
        "mainTitle": "What We Do",
        "oil": {
          "label": "Oil Logistics",
          "land": {
            "title": "Land Transport",
            "desc": "Providing reliable land transportation for oil and bulk materials such as mineral rocks, using dedicated logistic vehicles."
          },
          "maritime": {
            "title": "Maritime Solutions",
            "desc": "Offering comprehensive maritime transport services including time charter and freight charter for secure offshore distribution."
          }
        },
        "solar": {
          "label": "Solar Solutions",
          "installation": {
            "title": "Solar Panel Installation",
            "desc": "Robust, high-efficiency solar power installations tailored for commercial and industrial energy demands to maximize energy yield."
          },
          "maintenance": {
            "title": "Technology Services",
            "desc": "Turnkey engineering services including continuous monitoring, IT support, and proactive system care to ensure smooth operations."
          }
        }
      },
      "sectors": {
        "mainTitle": "Our Services",
        "oil": {
          "title": "Oil Transport Trucks",
          "desc": "Our land-based fuel distribution is supported by a fleet of licensed oil transport trucks, ensuring safe and timely delivery across Indonesia."
        },
        "mineral": {
          "title": "Mineral Rocks Distribution",
          "desc": "We provide efficient and reliable transportation of mineral rocks such as limestone and coal to support industrial, construction, and energy sector needs."
        }
      },
      "footer": {
        "desc": "Pushing high-level productivity by saving time & energy.",
        "contactTitle": "Contact Us",
        "servicesTitle": "Our Services",
        "servicesList": {
          "freight": "Solar Energy",
          "land": "Land Transport",
          "tech": "Technology Services",
          
        },
        "rights": "All rights reserved.",
        "wa": "I'll be in touch!"
      },
      "oilLogistics": {
        "heroTitle": "Powered by the Next-Generation Fleet",
        "heroDesc": "PT. Cakrawala Sejahtera employs high-capacity, licensed oil transport trucks, delivering secure output with maximal efficiency across Indonesia.",
        "download": "Download Brochure",
        "scroll": "Scroll Down",
        "badge": "Winner in Every Route",
        "sectionTitle": "Efficiency and Reliability Dual Drive",
        "features": {
          "f1": {
            "title": "High-Capacity Trucks",
            "desc": "Our mainstream fleet utilizes specialized tanks, while our new generation fleet rate is at 85±5% efficiency, significantly higher than standard industry rates."
          },
          "f2": {
            "title": "Excellent Safety Standards",
            "desc": "In harsh conditions (such as off-road or extreme weather), our drivers demonstrate superior performance, with safety metrics increasing by 2.26-2.49% above average."
          },
          "f3": {
            "title": "Universal Scenarios",
            "desc": "With its 'three highs and three lows'—high capacity, high efficiency, high reliability, low delay, low risk, and low degradation—our logistics network is engineered for universal deployment across Indonesia."
          }
        }
      },
      "solar": {
        "back": "Back to Home",
        "videoHero": {
          "title": "Renewable Future",
          "desc": "Discover how we harness the power of the sun to drive sustainable growth."
        },
        "reveal": {
          "title": "Maximum Efficiency",
          "desc": "Redefining sustainable energy standards."
        },
        "hero": {
          "tag": "Solar Energy Solutions",
          "title1": "Empowering Industries.",
          "title2": "Unlocking Independence.",
          "desc": "PT. Cakrawala Sejahtera provides robust, high-efficiency solar power installations tailored for commercial and industrial energy demands. We integrate advanced technology with turnkey engineering services to deliver maximum energy yield, significantly reducing operational costs and ensuring long-term energy independence across Indonesia.",
          "btnConsult": "Request a Consultation",
          "btnDownload": "Download Full Specifications"
        },
        "whyUs": {
          "title": "Why Switch to Solar Energy?",
          "cards": {
            "expertise": {
              "title": "Deep Sectoral Expertise",
              "desc": "Delivering resilient supply chain strategies tailored specifically for the Oil, Gas, and Mining sectors with unmatched reliability."
            },
            "efficiency": {
              "title": "Technology-Driven Efficiency",
              "desc": "Advanced fleet management with real-time tracking. Optimizing routes and supply chain transparency."
            },
            "safety": {
              "title": "HSE Safety & Compliance",
              "desc": "Highest HSE safety standards without compromise. Compliant with all industry regulations and vital certifications."
            },
            "sustainability": {
              "title": "Sustainable Solution Transition",
              "desc": "It is a sustainable, renewable energy source that reduces carbon emissions, requires minimal maintenance, and powers homes cleanly."
            }
          }
        },
        "objections": {
          "title1": "What’s Holding You Back from",
          "highlight": "Switching to Solar?",
          "desc": "Transitioning to renewable energy is a significant strategic move. We address common commercial concerns with proven data and turnkey engineering, ensuring your switch is seamless, secure, and highly profitable.",
          "cards": {
            "cost": {
              "objection": "The upfront cost is too high.",
              "rebuttal": "Solar isn't just an expense; it's a high-yield investment. With optimized system designs, the average payback period for industrial facilities is only 3 to 5 years, unlocking decades of free electricity."
            },
            "maintenance": {
              "objection": "Maintenance will be a headache.",
              "rebuttal": "You won't have to lift a finger. Our turnkey solutions include continuous monitoring and proactive maintenance. We detect and resolve issues remotely before they ever impact your energy yield."
            },
            "weather": {
              "objection": "It won't work well in cloudy weather.",
              "rebuttal": "Modern solar panels rely on UV light, not just direct sunlight. Our Tier-1 high-efficiency modules are specifically engineered for superior low-irradiance performance, ensuring stable power generation year-round."
            },
            "disruption": {
              "objection": "Installation will disrupt operations.",
              "rebuttal": "We manage the entire project lifecycle—from structural audits to grid synchronization. Our professional engineers ensure a seamless installation process with zero disruption to your daily business operations."
            }
          }
        },
        "pillars": {
          "title": "Core Performance Pillars",
          "desc": "Our systems are engineered using tier-1 components and advanced design principles to ensure stability and maximum return on investment.",
          "cards": {
            "yield": { "title": "Optimized Energy Yield", "desc": "Utilizing high-power, next-gen module technology (up to 670W+) to generate more electricity per square meter, maximizing your available roof or land space." },
            "reliability": { "title": "All-Weather Reliability", "desc": "Superior low-irradiance performance. Our systems are designed to continue generating stable power even during cloudy days, or early morning and late evening conditions." },
            "resilience": { "title": "Long-Term Resilience", "desc": "Industry-leading temperature coefficients and reinforced structural designs ensure consistent performance and low power degradation over a 25+ year lifespan." },
            "roi": { "title": "Accelerated ROI", "desc": "By lowering the Levelized Cost of Energy (LCOE) and reducing BOS costs, we provide a faster payback period, making solar a highly cost-effective investment for your business." }
          }
        },
        "approach": {
          "title": "Are You Ready to Reduce Costs and Gain Energy Independence?",
          "desc": "We manage the entire project lifecycle, ensuring a seamless and worry-free transition to clean energy for your operational facilities.",
          "steps": {
            "step1": { "title": "1. Consult & Audit", "desc": "Site assessment and energy consumption analysis." },
            "step2": { "title": "2. Design & Engineering", "desc": "Custom system modeling and structural planning." },
            "step3": { "title": "3. Installation & Commissioning", "desc": "Professional execution with strict safety standards." },
            "step4": { "title": "4. Operation & Maintenance", "desc": "Continuous monitoring and proactive system care." }
          }
        },
        "roiCta": {
          "tag": "Strategic Investment",
          "title1": "Are You Ready to",
          "highlight1": "Reduce Costs",
          "title2": "& Gain",
          "highlight2": "Energy Independence?",
          "desc": "Transitioning your operational facilities and logistics hubs to solar power isn't just about sustainability—it's a high-ROI financial strategy. Shield your operations from fluctuating energy prices and secure a resilient, independent power source for the long term.",
          "list": {
            "item1": "Cut operational overhead by up to 40% annually.",
            "item2": "Protect your bottom line against utility rate hikes.",
            "item3": "Enhance corporate valuation with ESG compliance.",
            "item4": "Reliable energy for critical infrastructure 24/7."
          },
          "impact": {
            "title": "Projected Enterprise Impact",
            "stat1Val": "30-40%",
            "stat1LabelLine1": "Average Annual",
            "stat1LabelLine2": "Energy Savings",
            "stat2Val": "3-5 Yrs",
            "stat2LabelLine1": "Estimated",
            "stat2LabelLine2": "Payback Period"
          },
          "security": {
            "title": "Long-Term Security",
            "desc": "Commercial facilities utilizing solar can lock in their electricity rates for the next 25+ years, completely bypassing market inflation and grid volatility."
          }
        },
        "scenarios": {
          "title": "Our Products",
          "desc": "Our solar solutions are versatile, designed to be integrated into various industrial and commercial environments.",
          "btnDiscuss": "Discuss Your Project",
          "cards": {
            "industrial": { "title": "Industrial Facilities", "desc": "Ideal for large factory roofs and warehouse complexes to significantly reduce high electricity consumption." },
            "commercial": { "title": "Commercial Properties", "desc": "Optimizing office buildings, shopping centers, and hospitals to lower grid dependence and boost green credentials." },
            "utility": { "title": "Utility-Scale Projects", "desc": "Developing ground-mounted solar farms for large-scale power generation on available land or industrial parks." }
          }
        }
      },
      "itMaintenance": {
        "heroTitle": "Technology Services",
        "heroDesc": "Integrated technology solutions to support the efficiency, security, and operational productivity of PT. Cakrawala Sejahtera.",
        "sectionTitle": "Our Core IT Services",
        "services": {
          "hw": {
            "title": "Hardware & Software Support",
            "desc": "Routine maintenance and repair of hardware and software to ensure smooth business operations without interruptions."
          },
          "nw": {
            "title": "Network & Server Management",
            "desc": "Management and optimization of computer networks and enterprise servers to guarantee stability and data access speed."
          },
          "cyber": {
            "title": "Cybersecurity Solutions",
            "desc": "Implementation of multi-layered digital security systems to protect critical enterprise data assets from cyber threats."
          },
          "prev": {
            "title": "Preventive Maintenance",
            "desc": "Periodic system checks and maintenance to prevent system failures that could halt productivity."
          }
        }
      }
    }
  },
  ID: {
    translation: {
      "navbar": {
        "home": "Beranda",
        "about": "Tentang Kami",
        "services": "Layanan",
        "contact": "Hubungi Kami"
      },
      "hero": {
        "servicesBtn": "Layanan Kami",
        "contactBtn": "Hubungi Kami"
      },
      "divisions": {
        "oil": "Logistik Minyak",
        "solar": "Energi Surya"
      },
      "about": {
        "title": "Tentang Kami",
        "p1": "PT. Cakrawala Sejahtera adalah perusahaan swasta yang didirikan pada tahun 2011, yang bergerak di bidang penyediaan perangkat komunikasi radio berbasis IP, layanan teknologi informasi, pemeliharaan dan rekayasa teknis, serta integrasi sistem. Kami juga beroperasi di sektor logistik dan energi, menawarkan solusi maritim maupun darat.",
        "p2": "Operasional kami didukung oleh teknologi canggih dan dikelola oleh para profesional berpengalaman untuk memastikan efisiensi, keandalan, dan kinerja yang tinggi. Selain layanan utama kami, kami juga terlibat dalam transportasi minyak darat serta mengelola operasional energi surya, berkontribusi pada pengembangan energi berkelanjutan serta efisiensi pembangkitan listrik di darat.",
        "p3": "Di PT. Cakrawala Sejahtera, kami berkomitmen untuk memberikan layanan unggul yang memenuhi dan melampaui harapan klien kami, sembari menjunjung tinggi standar tanggung jawab lingkungan yang tertinggi."
      },
      "visionMission": {
        "visionTitle": "Visi Kami",
        "visionDesc": "Menjadi penyedia solusi terintegrasi terkemuka di sektor teknologi, logistik maritim, dan energi, mendorong pertumbuhan berkelanjutan dan inovasi di seluruh Indonesia dan sekitarnya.",
        "missionTitle": "Misi Kami",
        "missionDesc": "Menghadirkan sistem TI dan komunikasi yang andal, menyediakan layanan transportasi maritim dan darat yang efisien, serta mengembangkan operasi energi yang berkelanjutan sembari terus melampaui ekspektasi klien melalui keunggulan profesional."
      },
      "coreValues": {
        "mainTitle": "Nilai Inti Kami",
        "safety": {
          "title": "Utamakan Keselamatan",
          "desc": "Memberdayakan masyarakat dengan komitmen kami terhadap keselamatan di setiap operasi."
        },
        "reliability": {
          "title": "Keandalan",
          "desc": "Kami memegang teguh komitmen untuk memberikan layanan dengan konsistensi, keandalan, dan profesionalisme."
        },
        "satisfaction": {
          "title": "Kepuasan Pelanggan",
          "desc": "Kami berusaha untuk memahami dan melampaui ekspektasi klien kami dengan memberikan solusi yang disesuaikan dan layanan yang luar biasa."
        },
        "innovation": {
          "title": "Inovasi",
          "desc": "Kami terus mencari teknologi dan pendekatan inovatif untuk meningkatkan efisiensi, keberlanjutan, dan daya saing."
        },
        "environment": {
          "title": "Tanggung Jawab Lingkungan",
          "desc": "Kami berdedikasi untuk meminimalkan jejak lingkungan kami melalui praktik yang bertanggung jawab dan kepatuhan terhadap peraturan."
        }
      },
      "whyUsHome": {
        "title1": "Mengapa Cakrawala Sejahtera Adalah ",
        "titleHighlight": "Pilihan Cerdas",
        "title2": " untuk Pertumbuhan Berkelanjutan",
        "desc": "Kami tidak sekadar memberikan layanan; kami bermitra dengan Anda untuk membangun masa depan yang tangguh dan berwawasan lingkungan bagi bisnis Anda.",
        "cards": {
          "expertise": {
            "title": "Keahlian Teruji",
            "desc": "Bertahun-tahun pengalaman menghadirkan solusi logistik dan energi terbarukan yang andal dan disesuaikan dengan industri Anda."
          },
          "sustainability": {
            "title": "Fokus Keberlanjutan",
            "desc": "Kami mengintegrasikan praktik ramah lingkungan untuk meminimalkan jejak karbon dan mendorong pertumbuhan berkelanjutan jangka panjang."
          },
          "safety": {
            "title": "Keselamatan Tanpa Kompromi",
            "desc": "Protokol keselamatan yang ketat memastikan operasi tanpa insiden (zero-harm) di seluruh proyek darat, laut, dan energi kami."
          },
          "efficiency": {
            "title": "Efisiensi Inovatif",
            "desc": "Memanfaatkan teknologi terbaru untuk mengoptimalkan rantai pasok dan memaksimalkan output energi."
          }
        }
      },
      "services": {
        "mainTitle": "Apa yang Kami Lakukan",
        "oil": {
          "label": "Logistik & Minyak",
          "land": {
            "title": "Transportasi Darat",
            "desc": "Menyediakan transportasi darat yang andal untuk minyak dan material curah seperti batuan mineral (batu kapur, batu bara) menggunakan kendaraan logistik khusus."
          },
          "maritime": {
            "title": "Solusi Maritim",
            "desc": "Menawarkan layanan transportasi maritim yang komprehensif termasuk penyewaan kapal berdasarkan waktu (time charter) dan muatan (freight charter) untuk distribusi lepas pantai yang aman."
          }
        },
        "solar": {
          "label": "Solusi Energi Surya",
          "installation": {
            "title": "Instalasi Panel Surya",
            "desc": "Instalasi tenaga surya berefisiensi tinggi dan tangguh yang disesuaikan untuk kebutuhan energi komersial dan industri guna memaksimalkan hasil energi."
          },
          "maintenance": {
            "title": "Servis Teknologi",
            "desc": "Layanan teknik menyeluruh termasuk pemantauan berkelanjutan, dukungan TI, dan perawatan sistem proaktif untuk memastikan kelancaran operasi."
          }
        }
      },
      "sectors": {
        "mainTitle": "Layanan Kami",
        "oil": {
          "title": "Truk Angkutan Minyak",
          "desc": "Distribusi bahan bakar darat kami didukung oleh armada truk pengangkut minyak berlisensi, memastikan pengiriman yang aman dan tepat waktu di seluruh Indonesia."
        },
        "mineral": {
          "title": "Distribusi Batuan Mineral",
          "desc": "Kami menyediakan transportasi batuan mineral yang efisien dan andal seperti batu kapur dan batu bara untuk mendukung kebutuhan sektor industri, konstruksi, dan energi."
        }
      },
      "footer": {
        "contactTitle": "Hubungi Kami",
        "servicesTitle": "Layanan Kami",
        "servicesList": {
          "time": "Time Charter",
          "freight": "Freight Charter",
          "land": "Transportasi Darat",
          "tech": "Layanan Teknologi",
          "it": "Pemeliharaan TI"
        },
        "rights": "Hak cipta dilindungi undang-undang.",
        "wa": "Hubungi kami!"
      },
      "oilLogistics": {
        "heroTitle": "Didukung oleh Armada Generasi Terbaru",
        "heroDesc": "PT. Cakrawala Sejahtera menggunakan truk pengangkut minyak berlisensi dan berkapasitas tinggi, memberikan hasil yang aman dengan efisiensi maksimal di seluruh Indonesia.",
        "download": "Unduh Brosur",
        "scroll": "Gulir ke Bawah",
        "badge": "Unggul di Setiap Rute",
        "sectionTitle": "Kombinasi Efisiensi dan Keandalan",
        "features": {
          "f1": {
            "title": "Truk Berkapasitas Tinggi",
            "desc": "Armada utama kami menggunakan tangki khusus, sementara tingkat efisiensi armada generasi baru kami berada di 85±5%, jauh lebih tinggi dari standar industri."
          },
          "f2": {
            "title": "Standar Keselamatan Tinggi",
            "desc": "Dalam kondisi ekstrem (seperti off-road atau cuaca buruk), pengemudi kami menunjukkan kinerja superior, dengan metrik keselamatan meningkat sebesar 2.26-2.49% di atas rata-rata."
          },
          "f3": {
            "title": "Skenario Universal",
            "desc": "Dengan 'tiga tinggi dan tiga rendah'—kapasitas tinggi, efisiensi tinggi, keandalan tinggi, penundaan rendah, risiko rendah, dan degradasi rendah—jaringan logistik kami dirancang untuk penerapan universal di seluruh Indonesia."
          }
        }
      },
      "solar": {
        "back": "Kembali ke Beranda",
        "videoHero": {
          "title": "Masa Depan Terbarukan",
          "desc": "Temukan bagaimana kami memanfaatkan kekuatan matahari untuk mendorong pertumbuhan yang berkelanjutan."
        },
        "reveal": {
          "title": "Efisiensi Maksimal",
          "desc": "Mendefinisikan ulang standar energi yang berkelanjutan."
        },
        "hero": {
          "tag": "Solusi Energi Surya",
          "title1": "Memberdayakan Industri.",
          "title2": "Mewujudkan Kemandirian.",
          "desc": "PT. Cakrawala Sejahtera menyediakan instalasi tenaga surya berefisiensi tinggi dan tangguh yang disesuaikan untuk kebutuhan energi komersial dan industri. Kami mengintegrasikan teknologi canggih dengan layanan teknik menyeluruh (turnkey) untuk menghasilkan output energi maksimal, mengurangi biaya operasional secara signifikan, dan memastikan kemandirian energi jangka panjang di seluruh Indonesia.",
          "btnConsult": "Minta Konsultasi",
          "btnDownload": "Unduh Spesifikasi Lengkap"
        },
        "whyUs": {
          "title": "Mengapa Beralih ke Tenaga Surya?",
          "cards": {
            "expertise": {
              "title": "Ekspertis Sektoral Mendalam",
              "desc": "Menghadirkan strategi rantai pasokan yang tangguh dan dirancang khusus untuk sektor Minyak, Gas, dan Pertambangan dengan keandalan yang tak tertandingi."
            },
            "efficiency": {
              "title": "Efisiensi Berbasis Teknologi",
              "desc": "Manajemen armada canggih dengan pelacakan real-time. Mengoptimalkan rute dan transparansi rantai pasok."
            },
            "safety": {
              "title": "Keamanan & Kepatuhan HSE",
              "desc": "Standar keselamatan HSE tertinggi tanpa kompromi. Patuh terhadap semua peraturan industri dan sertifikasi vital."
            },
            "sustainability": {
              "title": "Transisi Solusi Berkelanjutan",
              "desc": "Komitmen pada logistik bersih. Menghubungkan rantai pasok industri Anda dengan solusi energi terbarukan."
            }
          }
        },
        "objections": {
          "title1": "Apa yang Menahan Anda untuk",
          "highlight": "Beralih ke Tenaga Surya?",
          "desc": "Beralih ke energi terbarukan adalah langkah strategis yang signifikan. Kami mengatasi kekhawatiran komersial umum dengan data teruji dan rekayasa terpadu, memastikan transisi Anda mulus, aman, dan sangat menguntungkan.",
          "cards": {
            "cost": {
              "objection": "Biaya awalnya terlalu tinggi.",
              "rebuttal": "Tenaga surya bukan sekadar pengeluaran; ini adalah investasi dengan hasil tinggi. Dengan desain sistem yang dioptimalkan, rata-rata waktu balik modal (BEP) untuk fasilitas industri hanya 3 hingga 5 tahun, membuka akses listrik gratis selama puluhan tahun."
            },
            "maintenance": {
              "objection": "Pemeliharaannya pasti merepotkan.",
              "rebuttal": "Anda tidak perlu repot sama sekali. Solusi terpadu kami mencakup pemantauan berkelanjutan dan pemeliharaan proaktif. Kami mendeteksi dan menyelesaikan masalah dari jarak jauh sebelum berdampak pada hasil energi Anda."
            },
            "weather": {
              "objection": "Tidak akan berfungsi maksimal saat cuaca mendung.",
              "rebuttal": "Panel surya modern mengandalkan sinar UV, bukan hanya sinar matahari langsung. Modul efisiensi tinggi Tier-1 kami dirancang khusus untuk performa unggul di kondisi minim cahaya, memastikan pembangkitan daya yang stabil sepanjang tahun."
            },
            "disruption": {
              "objection": "Proses instalasi akan mengganggu kegiatan operasional.",
              "rebuttal": "Kami mengelola seluruh siklus proyek—mulai dari audit struktural hingga sinkronisasi jaringan. Teknisi profesional kami memastikan proses instalasi berjalan mulus tanpa mengganggu operasi bisnis harian Anda."
            }
          }
        },
        "pillars": {
          "title": "Pilar Kinerja Utama",
          "desc": "Sistem kami dirancang menggunakan komponen tier-1 dan prinsip desain canggih untuk memastikan stabilitas dan pengembalian investasi yang maksimal.",
          "cards": {
            "yield": { "title": "Hasil Energi Optimal", "desc": "Memanfaatkan teknologi modul generasi terbaru berdaya tinggi (hingga 670W+) untuk menghasilkan lebih banyak listrik per meter persegi, memaksimalkan area atap atau lahan Anda yang tersedia." },
            "reliability": { "title": "Keandalan di Segala Cuaca", "desc": "Performa unggul di kondisi minim cahaya. Sistem kami dirancang untuk terus menghasilkan daya yang stabil bahkan saat cuaca mendung, atau di kondisi pagi dan sore hari." },
            "resilience": { "title": "Ketahanan Jangka Panjang", "desc": "Koefisien suhu terdepan di industri dan desain struktural yang diperkuat memastikan performa konsisten dan degradasi daya yang rendah selama lebih dari 25 tahun masa operasional." },
            "roi": { "title": "ROI yang Dipercepat", "desc": "Dengan menurunkan Levelized Cost of Energy (LCOE) dan menekan biaya BOS, kami memberikan periode pengembalian modal yang lebih cepat, menjadikan tata surya investasi yang sangat hemat biaya untuk bisnis Anda." }
          }
        },
        "approach": {
          "title": "Apakah Anda Siap Mengurangi Biaya dan Meraih Kemandirian Energi?",
          "desc": "Kami mengelola seluruh siklus hidup proyek, memastikan transisi yang mulus dan bebas khawatir menuju energi bersih untuk fasilitas operasional Anda.",
          "steps": {
            "step1": { "title": "1. Konsultasi & Audit", "desc": "Penilaian lokasi dan analisis konsumsi energi." },
            "step2": { "title": "2. Desain & Rekayasa", "desc": "Pemodelan sistem khusus dan perencanaan struktural." },
            "step3": { "title": "3. Instalasi & Komisioning", "desc": "Eksekusi profesional dengan standar keselamatan yang ketat." },
            "step4": { "title": "4. Operasi & Pemeliharaan", "desc": "Pemantauan berkelanjutan dan perawatan sistem secara proaktif." }
          }
        },
        "roiCta": {
          "tag": "Investasi Strategis",
          "title1": "Apakah Anda Siap untuk",
          "highlight1": "Mengurangi Biaya",
          "title2": "& Meraih",
          "highlight2": "Kemandirian Energi?",
          "desc": "Beralihnya fasilitas operasional dan pusat logistik Anda ke tenaga surya bukan sekadar tentang keberlanjutan—ini adalah strategi finansial dengan ROI tinggi. Lindungi operasi Anda dari fluktuasi harga energi dan amankan sumber daya yang tangguh serta mandiri untuk jangka panjang.",
          "list": {
            "item1": "Pangkas biaya operasional hingga 40% setiap tahunnya.",
            "item2": "Lindungi keuntungan bersih Anda dari kenaikan tarif listrik.",
            "item3": "Tingkatkan valuasi perusahaan dengan kepatuhan ESG.",
            "item4": "Energi yang andal untuk infrastruktur kritis 24/7."
          },
          "impact": {
            "title": "Proyeksi Dampak Perusahaan",
            "stat1Val": "30-40%",
            "stat1LabelLine1": "Rata-rata Penghematan",
            "stat1LabelLine2": "Energi Tahunan",
            "stat2Val": "3-5 Thn",
            "stat2LabelLine1": "Estimasi",
            "stat2LabelLine2": "Periode Pengembalian (BEP)"
          },
          "security": {
            "title": "Keamanan Jangka Panjang",
            "desc": "Fasilitas komersial yang menggunakan tenaga surya dapat mengunci tarif listrik mereka untuk 25+ tahun ke depan, sepenuhnya menghindari inflasi pasar dan volatilitas jaringan."
          }
        },
        "scenarios": {
          "title": "Produk Kami",
          "desc": "Solusi tata surya kami sangat serbaguna, dirancang untuk diintegrasikan ke dalam berbagai lingkungan industri dan komersial.",
          "btnDiscuss": "Diskusikan Proyek Anda",
          "cards": {
            "industrial": { "title": "Fasilitas Industri", "desc": "Sangat cocok untuk atap pabrik besar dan kompleks pergudangan untuk secara signifikan mengurangi tingginya konsumsi listrik." },
            "commercial": { "title": "Properti Komersial", "desc": "Mengoptimalkan gedung perkantoran, pusat perbelanjaan, dan rumah sakit untuk menurunkan ketergantungan pada jaringan listrik dan meningkatkan kredibilitas lingkungan hijau." },
            "utility": { "title": "Proyek Skala Utilitas", "desc": "Pengembangan ladang panel surya di atas tanah (ground-mounted) untuk pembangkit listrik skala besar di lahan kosong atau kawasan industri." }
          }
        }
      },
      "itMaintenance": {
        "heroTitle": "Layanan Pemeliharaan TI",
        "heroDesc": "Solusi teknologi terintegrasi untuk mendukung efisiensi, keamanan, dan produktivitas operasional PT. Cakrawala Sejahtera.",
        "sectionTitle": "Layanan TI Utama Kami",
        "services": {
          "hw": {
            "title": "Dukungan Perangkat Keras & Lunak",
            "desc": "Pemeliharaan rutin dan perbaikan perangkat keras serta perangkat lunak untuk memastikan operasional bisnis berjalan lancar tanpa hambatan."
          },
          "nw": {
            "title": "Manajemen Jaringan & Server",
            "desc": "Pengelolaan dan optimasi jaringan komputer serta server perusahaan untuk menjamin kestabilan dan kecepatan akses data."
          },
          "cyber": {
            "title": "Solusi Keamanan Siber",
            "desc": "Implementasi sistem keamanan digital berlapis untuk melindungi aset data penting perusahaan dari ancaman siber."
          },
          "prev": {
            "title": "Pemeliharaan Preventif",
            "desc": "Pengecekan dan pemeliharaan sistem secara berkala guna mencegah kerusakan sistem yang dapat menghentikan produktivitas."
          }
        }
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "EN", 
    fallbackLng: "EN", 
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;