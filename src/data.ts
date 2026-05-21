import { GymInfo, Program, Transformation, BlogPost, Review, FAQ } from "./types";

export const gymInfo: GymInfo = {
  name: "You Against You Fitness Center",
  rating: 4.7,
  reviewsCount: 331,
  phoneNumber: "073377 33390",
  whatsAppPhone: "917337733390",
  address: "GMR Tower #81/1, 14th Main Road, Begur Rd, Hongasandra, Bengaluru, Karnataka 560114",
  landmark: "Above Andhra Bank",
  instagram: "https://www.instagram.com/youagainstyou_bengaluru/",
  established: "2016",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.3490715369684!2d77.6253457!3d12.8859132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae153b81116c49%3A0xc47e30d7b7ce7cd5!2sYou%20Against%20You%20Fitness%20Center!5e0!3m2!1sen!2sin!4v1716301294000!5m2!1sen!2sin"
};

export const programs: Program[] = [
  {
    id: "hiit",
    name: "HIIT Workout Classes",
    category: "HIIT",
    description: "High-Intensity Interval Training designed to spike heart rate, burn massive calories, and improve VO2 max with short, volcanic bursts of exercise.",
    intensity: "High",
    duration: "45 Mins",
    burnRate: "600-800 kcal",
    benefits: ["Post-workout afterburn effects (EPOC)", "Rapid cardiovascular output", "Focal fat loss & core activation"],
    icon: "Zap"
  },
  {
    id: "crossfit",
    name: "CrossFit Core & Conditioning",
    category: "Strength",
    description: "Combine Olympic weightlifting, gymnastics, and high-intensity metabolic conditioning in a raw, elite athletic workspace.",
    intensity: "Expert",
    duration: "60 Mins",
    burnRate: "700-900 kcal",
    benefits: ["Functional skeletal strength", "Improved coordination and flexibility", "Mental resilience & physical toughness"],
    icon: "dumbbell"
  },
  {
    id: "personal-training",
    name: "Elite 1-on-1 Personal Training",
    category: "Group Training", // Categories aligned to filter
    description: "Tailored customized plans, posture alignment correction, progressive overload coaching, and daily biometric tracking designed directly for your metabolism.",
    intensity: "All Levels",
    duration: "60 Mins",
    burnRate: "Varies",
    benefits: ["100% personalized target routines", "Accelerated result loops", "Premium custom posture & safety advice"],
    icon: "UserCheck"
  },
  {
    id: "kickboxing",
    name: "Power Kickboxing",
    category: "Combat & MMA",
    description: "Fast-tempo combat combination drills utilizing hands, elbows, knees, and shin locks to unleash deep calorie burn and agility.",
    intensity: "High",
    duration: "50 Mins",
    burnRate: "550-700 kcal",
    benefits: ["Unbelievable shoulder & core sculpting", "Stress release/therapy", "Reflex training and coordination"],
    icon: "Swords"
  },
  {
    id: "mma",
    name: "Mixed Martial Arts (MMA)",
    category: "Combat & MMA",
    description: "Primal martial combat styling combining stand-up striking, clinch techniques, take-down mechanics, and defensive grappling.",
    intensity: "Expert",
    duration: "60 Mins",
    burnRate: "650-800 kcal",
    benefits: ["Explosive athletic stamina", "Authentic self-defense mechanics", "Full-body muscle activation"],
    icon: "ShieldAlert"
  },
  {
    id: "weight-training",
    name: "Full Scale Weight Training",
    category: "Strength",
    description: "Traditional bodybuilding and strength mechanics targeting deliberate muscle hypertrophy, physical alignment, and structural power.",
    intensity: "Medium",
    duration: "60 Mins",
    burnRate: "400-500 kcal",
    benefits: ["Increased resting metabolic rate", "Skeletal density and joint stability", "Targeted aesthetic muscle definition"],
    icon: "Beef"
  },
  {
    id: "yoga-classes",
    name: "Vinyasa & Power Yoga",
    category: "Mind & Balance",
    description: "A synchronized blend of breath flows, isometric dynamic postures, static flexibility holds, and deep mindfulness to center the inner soul.",
    intensity: "All Levels",
    duration: "60 Mins",
    burnRate: "250-350 kcal",
    benefits: ["Enhanced muscle elasticity & spine health", "Cortisol level mitigation (stress relief)", "Perfected balance and breathing mechanics"],
    icon: "Wind"
  },
  {
    id: "zumba",
    name: "Zumba Cardio Party",
    category: "Stamina & Cardio",
    description: "A high-stamina dance fitness class loaded with dynamic global music and choreography that turns boring cardio into a festival.",
    intensity: "Medium",
    duration: "50 Mins",
    burnRate: "500-600 kcal",
    benefits: ["Incredible mood enhancer", "Interval-style calorie incinerator", "Engaging coordination development"],
    icon: "Music"
  },
  {
    id: "cycling",
    name: "Rhythm Cycling & Spin",
    category: "Stamina & Cardio",
    description: "High-cadence RPM sessions synced to immersive, state-of-the-art audio. Focuses on explosive leg drive and endurance climbs.",
    intensity: "High",
    duration: "45 Mins",
    burnRate: "500-750 kcal",
    benefits: ["No-impact joint safe cardio", "Insane lower body powerhouse molding", "Unbeatable mental grit training"],
    icon: "Bike"
  },
  {
    id: "aerobics",
    name: "Classic Aerobics Flows",
    category: "Stamina & Cardio",
    description: "Rhythmic gymnastics and aerobic movements performed to upbeat music to optimize lung capacity and overall dynamic energy.",
    intensity: "Medium",
    duration: "50 Mins",
    burnRate: "450-550 kcal",
    benefits: ["Strengthens heart and lung muscles", "Improves overall cellular stamina", "High-energy social community experience"],
    icon: "Sparkles"
  },
  {
    id: "nutrition",
    name: "Premium Nutrition Consulting",
    category: "Mind & Balance",
    description: "Deep-dive caloric profiling, body-mass indexes (BMI), macronutrient guidelines, and ongoing lifestyle auditing to supercharge your workouts.",
    intensity: "All Levels",
    duration: "Ongoing",
    burnRate: "N/A",
    benefits: ["Friction-free custom eating guidelines", "Optimized physical recovery", "Evidence-backed non-restrictive dieting"],
    icon: "Scale"
  }
];

export const transformations: Transformation[] = [
  {
    id: "t1",
    name: "Vikram Sen",
    age: 29,
    beforeWeight: "96 kg",
    afterWeight: "78 kg",
    duration: "6 Months",
    programName: "CrossFit & Personal Training",
    description: "Vikram turned his life around in 2024. Overcoming high indices of stress and bad postures, he committed to You Against You's elite program. Under careful macro nutrition management and structured cross-functional lifting, Vikram shed complex visceral fat while adding critical core definition.",
    image: "/src/assets/images/athletic_transformation_1779358148364.png", // Custom generated asset!
    quote: "The name says it all. The gym didn't just transform my body; it transformed my everyday mindset. It was truly me against my old self."
  },
  {
    id: "t2",
    name: "Anjali Hegde",
    age: 33,
    beforeWeight: "79 kg",
    afterWeight: "63 kg",
    duration: "4 Months",
    programName: "HIIT & Kickboxing",
    description: "Struggling with postpartum physical lethargy, Anjali joined our high-impact early morning HIIT classes in Begur Road. Combining kickboxing reflex drills with proper low-glycemic meal guidelines, she accomplished a stunning visceral body composition transition safely, surging her daily energy.",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop",
    quote: "I found my strength here. The group workout culture at 'You Against You' has a high infectious energy that kept me regular and accountable!"
  },
  {
    id: "t3",
    name: "Raghav Reddy",
    age: 26,
    beforeWeight: "Lean Muscle Gain",
    afterWeight: "+8 kg Solid Mass",
    duration: "8 Months",
    programName: "Weight Training & MMA",
    description: "Raghav arrived with a classic ectomorphic frame and desired serious athletic mass. We initiated an progressive hypertrophy routine focusing heavily on multi-joint compounds (Deadlifts, Olympic Squats, Overhead Presses) paired with severe high-rep MMA wrestling drills.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop",
    quote: "The trainers pushed me to boundaries I never knew I possessed. Learning authentic MMA alongside heavy plates is the absolute gold standard."
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    title: "The Ultimate Guide to Progressive Overload: Build Muscle Safely",
    category: "Training Tips",
    author: "Head coach Kumar Shiv",
    date: "May 18, 2026",
    excerpt: "Discover the golden law of hypertrophy. Why lifting the same weights week after week is stalling your fat loss and physical limits, and how to program safe increments.",
    content: [
      "To build muscle strength and trigger body transformations, your skeletal muscles must adapt to high workloads. This fundamental physiological law is called progressive overload. Simply put, if you don't continually challenge your muscles, they have no biochemical trigger to grow.",
      "The most obvious way is to add weight to the bar. However, we see athletes in our Begur Rd gym overdo this, leading to mechanical joint injuries. Safe progressive overload can also involve adding more reps, slowing down the eccentric phase (time-under-tension), minimizing rest intervals, or improving raw posture.",
      "We recommend tracking your workouts on a logbook. Try to beat your performance by just 1% every session. Even an extra single rep on your final set triggers muscle activation that signals calorie-burning hormones. Commit to progress, not perfection!"
    ],
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
    tags: ["Hypertrophy", "Strength", "Beginner Tips"]
  },
  {
    id: "blog-2",
    title: "HIIT vs. Steady-State Cardio: Which Shreds Fat Faster?",
    category: "Cardio",
    author: "Coach Divya Gowda",
    date: "April 29, 2026",
    excerpt: "Sifting through the fitness noise. Learn if spending an hour on the treadmill is better or worse than 20 minutes of volcanic high-intensity metabolic training.",
    content: [
      "Cardiovascular training is critical for cellular energy, heart rhythm, and metabolic rates. But should you spend your limited gym time walking at an incline or doing full explosive intervals? The answer is tied to EPOC (Excess Post-Exercise Oxygen Consumption).",
      "During steady-state cardio, you only burn calories while moving. Once you step off the treadmill, the caloric burn drops. With high-intensity workouts like HIIT and Combat Kickboxing, your physical body goes into an oxygen deficit. To restore homeostatic balance, your metabolism remains highly elevated for up to 24 hours after you leave.",
      "However, HIIT shouldn't be executed 6 days a week due to high central nervous system taxing. At You Against You, we recommend a smart hybrid weekly schedule: 2-3 sessions of intense Group Cross-Training, 2 days of targeted lifting, and 1 day of low-impact yoga or rhythmic stretching."
    ],
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=600&auto=format&fit=crop",
    tags: ["HIIT", "Cardio", "Fat Loss"]
  },
  {
    id: "blog-3",
    title: "Nutrition Basics: Fueling Your Body Before and After the Bell",
    category: "Nutrition",
    author: "Nutrition Coach S. Rao",
    date: "Mar 15, 2026",
    excerpt: "Nutrition isn't a starving contest. Understand how timing your complex carbohydrates and quick protein triggers faster physical recovery and limits exhaustion.",
    content: [
      "Many athletes assume that to lose weight, they must radically starve their muscle tissues. This is the fastest route to muscle loss, joint degeneration, and systemic hormonal crashes. Your body is a high-performance machine; it requires chemical fuel.",
      "Pre-workout feeding should focus on easily digestible complex carbohydrates 60-90 minutes before stepping into the gym. Oatmeal, bananas, or a piece of whole-wheat sourdough toast provide steady muscular glycogen. This prevents premature exhaustion during kickboxing or heavy kettlebell lifts.",
      "Post-workout is all about synthetic muscle recovery. Within 45 minutes of training, your cells are highly insulin-sensitive and eager for amino acids. Pairing a high-quality protein source like eggs, paneer, or premium whey with rapid recovery carbs restarts glycogen synthesis and repairs micro-tears beautifully."
    ],
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=600&auto=format&fit=crop",
    tags: ["Diet", "Recovery", "Meal Prep"]
  },
  {
    id: "blog-4",
    title: "The Power of MMA & Combat Drills for Everyday Desk Workers",
    category: "Combat & MMA",
    author: "Fighter Kumar (MMA Lead)",
    date: "Feb 10, 2026",
    excerpt: "How practicing boxing and kickboxing defenses activates deep physical coordination, corrects back posture, and drives extreme workplace cognitive focus.",
    content: [
      "Working 9-to-5 behind a computer screen causes rounded shoulders, tightly locked hip flexors, and a dormant nervous system. While traditional gym equipment acts on isolated muscles, MMA and combat-infused drills force the entire body into unified action.",
      "Throwing a proper boxing rotation doesn't just activate the shoulder; it starts at the ball of the foot, transfers torque through the hip, and locks the oblique abdominal wall. This dynamic movement pattern corrects postural imbalances, strengthens the lower back, and improves body composition.",
      "Moreover, hit-pads on focus mitts demands full kinetic presence. You cannot worry about emails or pending deadlines when a punch is coming your way! It acts as high-grade dynamic mindfulness that resets cognitive stress and leaves you feeling invincible."
    ],
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1517438476312-10d79c01926d?q=80&w=600&auto=format&fit=crop",
    tags: ["MMA", "Stress Relief", "Posture"]
  }
];

export const reviews: Review[] = [
  {
    id: "r1",
    author: "Rahul Gautam",
    rating: 5,
    comment: "Simply the best fitness center in Begur Road. The CrossFit and HIIT sessions are intense, properly structured and energetic. The trainers are always correcting our posture.",
    source: "Google Local Guide",
    date: "2 weeks ago"
  },
  {
    id: "r2",
    author: "Devendra S.",
    rating: 5,
    comment: "Established in 2016, this place has maintained top notch vibes. They have excellent functional equipment, lockers are always tidy, and the personal training plans are highly precise. I lost 12 kgs here!",
    source: "Google Maps Review",
    date: "1 month ago"
  },
  {
    id: "r3",
    author: "Shweta Rao",
    rating: 5,
    comment: "Zumba and Yoga classes on weekends are so much fun! MMA and boxing sessions are elite since trainers are professional fighters. Payment options are flexible, and it has plenty of space around.",
    source: "Google Map Review",
    date: "3 weeks ago"
  },
  {
    id: "r4",
    author: "Preetham Raj",
    rating: 5,
    comment: "It's literally You Against You every single day! Clean showers, good community, affordable rates in Hongasandra, and top class coaches who motivate you to cross your boundaries.",
    source: "Google Local Guide",
    date: "2 months ago"
  }
];

export const FAQs: FAQ[] = [
  {
    id: "faq-1",
    question: "Do you offer demo or trial classes for new members?",
    answer: "Yes, we offer 1 free high-intensity group trial class for new local candidates. You can book your slot easily by clicking our 'Book on WhatsApp' CTA in the booking section, and our administrative coordinator will lock your timing.",
    category: "Membership"
  },
  {
    id: "faq-2",
    question: "Which landmark of Begur Road are you located at?",
    answer: "We are extremely easy to locate! You Against You is positioned in Hongasandra Begur Road, situated on the main road directly above the former Andhra Bank (now Union Bank of India) on GMR Tower, G-Floor & First Floor.",
    category: "Location"
  },
  {
    id: "faq-3",
    question: "What are the timings and shifts? Do you open on Sundays?",
    answer: "We are open from Monday through Saturday with comprehensive operational hours: 5:30 am to 10:00 pm. On Sundays, we run special condensed cardio & recovery hours from 7:00 am to 10:00 am.",
    category: "Working Hours"
  },
  {
    id: "faq-4",
    question: "Do I need prior martial arts experience for MMA or Kickboxing?",
    answer: "Absolutely not! Over 90% of our combat fitness subscribers are absolute beginners. Classes are divided into technical modules, glove work, and cardiorespiratory pads, allowing you to learn at your exact coordination level.",
    category: "Classes"
  },
  {
    id: "faq-5",
    question: "What payment options do you support?",
    answer: "We offer completely flexible transactional gateways. We accept Rupay/Visa/MasterCard Debit/Credit Cards, standard UPI (such as Google Pay, PhonePe, Paytm), and offline Cash payments directly at the front desk.",
    category: "Billing"
  }
];

export const galleryImages = [
  {
    id: "g1",
    url: "/src/assets/images/gym_hero_cinematic_1779358111155.png",
    title: "Premium Functional Turf & Barbells",
    description: "Equipped with custom high-grip rubber grids and powerlifting racks"
  },
  {
    id: "g2",
    url: "/src/assets/images/gym_strength_gallery_1779358131128.png",
    title: "Precision Hypertrophy Row",
    description: "Racks loaded with high-density dumbbells and cast-iron kettlebells"
  },
  {
    id: "g3",
    url: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop",
    title: "Dedicated Combat Training Floor",
    description: "Suspended heavy bags, target mitts, and soft sparring mat layers"
  },
  {
    id: "g4",
    url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop",
    title: "Cardio & Steady Spin Section",
    description: "Equipped with low-impact magnetic cycles and pro climb treadmills"
  }
];
