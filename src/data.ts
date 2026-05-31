import { DentalService, CustomerReview, ClinicMeta } from './types';

export const CLINIC_META: ClinicMeta = {
  name: "Krishna Dental Patna",
  hindiName: "कृष्ण डेंटल पटना",
  tagline: "A Complete Family Dental Clinic",
  ratingCount: 581,
  averageRating: 4.8,
  phone: "+91 82105 08110",
  address: "Kriti Fuel, Kankarbagh Road, opp. H.P petrol pump, near Laddu Gopal Sweets, Kumhrar, Patna, Bihar 800026",
  directionsNear: "Opposite H.P Petrol Pump, Near Laddu Gopal Sweets, Kumhrar, Kankarbagh",
  plusCode: "J52J+9C Patna, Bihar",
  hours: {
    status: "Opens 10:00 AM on Monday",
    weekly: [
      { day: "Monday", hours: "10:00 AM - 08:30 PM" },
      { day: "Tuesday", hours: "10:00 AM - 08:30 PM" },
      { day: "Wednesday", hours: "10:00 AM - 08:30 PM" },
      { day: "Thursday", hours: "10:00 AM - 08:30 PM" },
      { day: "Friday", hours: "10:00 AM - 08:30 PM" },
      { day: "Saturday", hours: "10:00 AM - 08:30 PM" },
      { day: "Sunday", hours: "10:00 AM - 02:00 PM", closed: false } // often open half day or emergency
    ]
  }
};

export const SERVICES: DentalService[] = [
  {
    id: "smile-aligners",
    name: "Smile Aligner Fitting",
    hindiName: "स्माइल एलाइनर फिटिंग",
    description: "Premium invisible clear aligners for teeth straightening. Custom-designed, comfortable, and hygienic substitute for traditional braces.",
    category: "orthodontics",
    benefits: [
      "Nearly invisible comfortable design",
      "Removable for eating and flossing",
      "Custom 3D scan and tailored treatment plan",
      "Faster results with advanced clinic standards"
    ],
    duration: "6 - 12 Months plan",
    priceEstimate: "Rs. 25,000 onwards",
    iconName: "Sparkles",
    popular: true
  },
  {
    id: "teeth-jewellery",
    name: "Teeth Jewellery 💫",
    hindiName: "दांतों की ज्वेलरी",
    description: "Elevate your smile with secure, painless teeth jewels or crystal studs. Non-invasive, safe procedure that turns your smile into a statement.",
    category: "cosmetic",
    benefits: [
      "No drilling or damage to enamel",
      "100% painless single-session procedure",
      "High-grade biocompatible crystals and gems",
      "Easily removable by professional dentist anytime"
    ],
    duration: "15 - 20 Mins",
    priceEstimate: "Rs. 1,500 - 3,500",
    iconName: "Gem",
    popular: true
  },
  {
    id: "rct-pain-treatment",
    name: "Painless Root Canal (RCT)",
    hindiName: "दर्द रहित रूट कैनाल",
    description: "Save decayed or highly infected teeth with painless root canal therapy under modern rotary equipment. Fast, tooth-saving procedure.",
    category: "general",
    benefits: [
      "Advanced electronic apex locators for high precision",
      "Minimally invasive, single-visit specialized RCT",
      "Relieves chronic tooth pain and prevents tooth extraction",
      "Protected with durable ceramic crowns"
    ],
    duration: "1 - 2 Sessions",
    priceEstimate: "Rs. 3,500 - 6,000",
    iconName: "ShieldAlert",
    popular: true
  },
  {
    id: "fillings-restorations",
    name: "Teeth Filling & Restoration",
    hindiName: "दांत भरना और बहाली",
    description: "Restore damaged or decayed teeth with matching composite resin white fillings. Strong, durable, and natural-looking.",
    category: "general",
    benefits: [
      "Tooth-colored materials blend seamlessly",
      "Restores structural integrity and chewing strength",
      "Prevents progression of cavities and sensitivity",
      "Completed in a single quick, painless visit"
    ],
    duration: "30 - 45 Mins",
    priceEstimate: "Rs. 1,200 - 2,500",
    iconName: "Layers"
  },
  {
    id: "scaling-cleaning",
    name: "Pro Scaling & Cleaning",
    hindiName: "दांतों की सफाई (स्केलिंग)",
    description: "Deep professional cleaning and plaque removal using state-of-the-art ultrasonic scalers. Promotes excellent gum health and fresh breath.",
    category: "general",
    benefits: [
      "Removes stubborn tartar, plaque, and tobacco stains",
      "Addresses gum bleeding, swelling, and bad breath",
      "Strict double-autoclave sterilization protocols",
      "Includes protective teeth polishing treatment"
    ],
    duration: "30 - 50 Mins",
    priceEstimate: "Rs. 1,000 - 2,000",
    iconName: "Activity"
  },
  {
    id: "pedodontist",
    name: "Family & Pediatric Dentistry",
    hindiName: "बच्चों का डेंटल केयर",
    description: "Empathetic and gentle dental care specifically tailored for kids. Fluoride treatments, cavity prevention, and habit correction.",
    category: "pediatric",
    benefits: [
      "Warm, friendly environment for children to ease fear",
      "Painless baby teeth extractions & restorations",
      "Protective fissure sealants for cavity prevention",
      "Proper oral hygiene training for kids"
    ],
    duration: "30 - 60 Mins",
    priceEstimate: "Rs. 800 - 1,800",
    iconName: "Smile"
  },
  {
    id: "implants-dentures",
    name: "Implants & Senior Dentures",
    hindiName: "डेंटल इम्प्लांट और बत्तीसी",
    description: "Permanent dental implants or lightweight, natural-looking complete/partial dentures. Restore full chewing function and facial aesthetic.",
    category: "surgical",
    benefits: [
      "Premium titanium implants act like natural roots",
      "Custom comfortable flexi-dentures for seniors",
      "Prevents bone loss and shifting of adjacent teeth",
      "Life-long durable solutions under professional care"
    ],
    duration: "Multiple Stages",
    priceEstimate: "Rs. 18,000 - 35,000",
    iconName: "HeartHandshake"
  }
];

export const REVIEWS: CustomerReview[] = [
  {
    id: "rev1",
    author: "Sonam Srivastava",
    role: "Local Guide · 30 reviews · 7 photos",
    rating: 5,
    timeAgo: "5 months ago",
    text: "I had really a great Experience with Dr.Rahul.. I was genuinely impressed by both the clinical standards and the patient-centric approach maintained there. Dr.Rahul sets an exemplary benchmark for comprehensive dental care delivered with perfection.",
    tags: ["Excellent Ambience", "Patient-Centric", "Comprehensive Care"],
    response: "Thank you for choosing Krishna Dental Clinic, We truly appreciate your trust in us 🙏😊 Regards Team Krishna Dental Patna"
  },
  {
    id: "rev2",
    author: "NITISH KUMAR",
    role: "1 review",
    rating: 5,
    timeAgo: "6 months ago",
    text: "I recently visited Dr. Rahul Kumar for my Smile Aligner fitting, and I had a great experience from start to finish. The clinic was clean, well-organized, and followed all hygiene protocols, which instantly put me at ease. Highly impressed with his detailed guidance.",
    tags: ["Smile Aligner", "Proper Hygiene", "Clean Clinic"],
    response: "Thank you for choosing Krishna Dental Clinic, We truly appreciate your trust in us 🙏😊 Regards Team Krishna Dental Patna"
  },
  {
    id: "rev3",
    author: "Deepti Dikshit",
    role: "3 reviews",
    rating: 5,
    timeAgo: "3 months ago",
    text: "Excellent dental care, very clean and well maintained .the doctor explained everything clearly .staff was polite and helpful. Highly recommended!!! Satisfied with the service.",
    tags: ["Clean & Well Maintained", "Polite Staff", "Highly Recommended"],
    response: "Thank you for choosing Krishna Dental Clinic, We truly appreciate your trust in us 🙏😊 Regards Team Krishna Dental Patna"
  }
];

export const SHORT_HIGHLIGHTS = [
  "Good environment, helpful staff & quality service.",
  "Just had a filling in 3 tooths and cleaning, good doctor in my opinion.",
  "Good behaviour Proper equipments Excellent ambience @Justified Price"
];
