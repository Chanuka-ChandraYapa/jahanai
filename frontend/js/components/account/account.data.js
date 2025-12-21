const AccountData = {
  storeOptions: [
    {
      id: "store-001",
      value: {
        en: "Downtown Main Street",
        si: "නගර මධ්‍ය ප්‍රධාන වීදිය",
        ta: "நகர மையப் பிரதான வீதி",
      },
    },
    {
      id: "store-002",
      value: {
        en: "Westfield Mall",
        si: "වෙස්ට්ෆීල්ඩ් සාප්පු සංකීර්ණය",
        ta: "வெஸ்ட்ஃபீல்ட் வணிக வளாகம்",
      },
    },
    {
      id: "store-003",
      value: {
        en: "Airport Terminal",
        si: "ගුවන් තොටුපල පර්යන්තය",
        ta: "விமான நிலைய முனையம்",
      },
    },
    {
      id: "store-004",
      value: {
        en: "Harbor District",
        si: "වරාය කලාපය",
        ta: "துறைமுக மாவட்டம்",
      },
    },
  ],

  categoryOptions: [
    {
      id: "electronics",
      value: {
        en: "Electronics",
        si: "විද්‍යුත් උපකරණ",
        ta: "மின்னணுவியல்",
      },
    },
    {
      id: "clothing",
      value: {
        en: "Clothing & Apparel",
        si: "ඇඳුම් පැළඳුම්",
        ta: "ஆடை மற்றும் உடை",
      },
    },
    {
      id: "home",
      value: {
        en: "Home & Garden",
        si: "නිවස සහ උද්‍යාන",
        ta: "வீடு மற்றும் தோட்டம்",
      },
    },
    {
      id: "sports",
      value: {
        en: "Sports & Outdoors",
        si: "ක්‍රීඩා සහ එළිමහන්",
        ta: "விளையாட்டு மற்றும் வெளிப்புறம்",
      },
    },
    {
      id: "beauty",
      value: {
        en: "Beauty & Personal Care",
        si: "රූපලාවන්‍ය සහ පුද්ගලික සත්කාර",
        ta: "அழகு மற்றும் தனிப்பட்ட பராமரிப்பு",
      },
    },
  ],

  deliveryMethodOptions: [
    {
      id: "home",
      value: {
        en: "Home Delivery",
        si: "නිවසට බෙදාහැරීම",
        ta: "வீட்டு விநியோகம்",
      },
    },
    {
      id: "pickup",
      value: {
        en: "Store Pickup",
        si: "සාප්පුවෙන් ලබාගැනීම",
        ta: "கடையில் எடுத்துக்கொள்ளவும்",
      },
    },
    {
      id: "locker",
      value: {
        en: "Pickup Locker",
        si: "ලොකර් ලබාගැනීම",
        ta: "பிக்அப் லாக்கர்",
      },
    },
  ],

  deliveryTimeOptions: [
    {
      id: "anytime",
      value: {
        en: "Anytime",
        si: "ඕනෑම වේලාවක",
        ta: "எந்த நேரமும்",
      },
    },
    {
      id: "morning",
      value: {
        en: "Morning (8AM - 12PM)",
        si: "උදේ (පෙ.ව. 8 - දහවල් 12)",
        ta: "காலை (காலை 8 - 12)",
      },
    },
    {
      id: "afternoon",
      value: {
        en: "Afternoon (12PM - 5PM)",
        si: "දහවල් (දහවල් 12 - ප.ව. 5)",
        ta: "மதியம் (12 - மாலை 5)",
      },
    },
    {
      id: "evening",
      value: {
        en: "Evening (5PM - 9PM)",
        si: "සවස (ප.ව. 5 - රාත්‍රී 9)",
        ta: "மாலை (மாலை 5 - இரவு 9)",
      },
    },
  ],

  labels: {
    personalInfo: {
      en: "Personal Information",
      si: "පුද්ගලික තොරතුරු",
      ta: "தனிப்பட்ட தகவல்",
    },
    shoppingPrefs: {
      en: "Shopping Preferences",
      si: "සාප්පු සවාරි මනාපයන්",
      ta: "கொள்முதல் விருப்பங்கள்",
    },
    deliveryPrefs: {
      en: "Delivery Preferences",
      si: "බෙදාහැරීමේ මනාපයන්",
      ta: "விநியோக விருப்பங்கள்",
    },
    security: {
      en: "Security",
      si: "ආරක්ෂාව",
      ta: "பாதுகாப்பு",
    },
    firstName: {
      en: "First Name",
      si: "මුල් නම",
      ta: "முதல் பெயர்",
    },
    lastName: {
      en: "Last Name",
      si: "අවසාන නම",
      ta: "கடைசி பெயர்",
    },
    email: {
      en: "Email Address",
      si: "ඊමේල් ලිපිනය",
      ta: "மின்னஞ்சல் முகவரி",
    },
    phone: {
      en: "Phone Number",
      si: "දුරකථන අංකය",
      ta: "தொலைபேசி எண்",
    },
    preferredStore: {
      en: "Preferred Store",
      si: "කැමති සාප්පුව",
      ta: "விருப்பமான கடை",
    },
    preferredCategory: {
      en: "Favorite Category",
      si: "ප්‍රියතම කාණ්ඩය",
      ta: "பிடித்த வகை",
    },
    preferredDelivery: {
      en: "Preferred Delivery",
      si: "කැමති බෙදාහැරීම",
      ta: "விருப்பமான விநியோகம்",
    },
    preferredTimeSlot: {
      en: "Preferred Time Slot",
      si: "කැමති කාල පරාසය",
      ta: "விருப்பமான நேர இடைவெளி",
    },
    currentPassword: {
      en: "Current Password",
      si: "වත්මන් මුරපදය",
      ta: "தற்போதைய கடவுச்சொல்",
    },
    newPassword: {
      en: "New Password",
      si: "නව මුරපදය",
      ta: "புதிய கடவுச்சொல்",
    },
    save: {
      en: "Save Changes",
      si: "වෙනස්කම් සුරකින්න",
      ta: "மாற்றங்களைச் சேமி",
    },
    reset: {
      en: "Reset",
      si: "යළි සකසන්න",
      ta: "மீட்டமை",
    },
  },

  placeholders: {
    firstName: {
      en: "Enter your first name",
      si: "ඔබගේ මුල් නම ඇතුළත් කරන්න",
      ta: "உங்கள் முதல் பெயரை உள்ளிடவும்",
    },
    lastName: {
      en: "Enter your last name",
      si: "ඔබගේ අවසාන නම ඇතුළත් කරන්න",
      ta: "உங்கள் கடைசி பெயரை உள்ளிடவும்",
    },
    email: {
      en: "your.email@example.com",
      si: "your.email@example.com",
      ta: "your.email@example.com",
    },
    phone: {
      en: "For order updates",
      si: "ඇණවුම් යාවත්කාලීන සඳහා",
      ta: "ஆர்டர் புதுப்பிப்புகளுக்கு",
    },
    preferredStore: {
      en: "For in-store pickup",
      si: "සාප්පුවෙන් ලබාගැනීමට",
      ta: "கடையில் எடுக்க",
    },
    preferredCategory: {
      en: "For personalized offers",
      si: "පුද්ගලික දීමනා සඳහා",
      ta: "தனிப்பயனாக்கப்பட்ட சலுகைகளுக்கு",
    },
    currentPassword: {
      en: "Enter to change password",
      si: "මුරපදය වෙනස් කිරීමට ඇතුළත් කරන්න",
      ta: "கடவுச்சொல்லை மாற்ற உள்ளிடவும்",
    },
    newPassword: {
      en: "Leave blank to keep current",
      si: "වත්මන් තබාගැනීමට හිස්ව තබන්න",
      ta: "தற்போதையதை வைத்திருக்க காலியாக விடவும்",
    },
  },

  messages: {
    loadError: {
      en: "Failed to load account data",
      si: "ගිණුම් දත්ත පූරණය කිරීමට අසමත් විය",
      ta: "கணக்கு தரவை ஏற்ற முடியவில்லை",
    },
    saveSuccess: {
      en: "Account settings saved successfully",
      si: "ගිණුම් සැකසුම් සාර්ථකව සුරකින ලදී",
      ta: "கணக்கு அமைப்புகள் வெற்றிகரமாக சேமிக்கப்பட்டன",
    },
    saveError: {
      en: "Failed to save account settings",
      si: "ගිණුම් සැකසුම් සුරැකීමට අසමත් විය",
      ta: "கணக்கு அமைப்புகளைச் சேமிக்க முடியவில்லை",
    },
    formError: {
      en: "Please fix the errors in the form",
      si: "කරුණාකර ෆෝමයේ දෝෂ නිවැරදි කරන්න",
      ta: "படிவத்தில் உள்ள பிழைகளை சரிசெய்யவும்",
    },
    passwordRequired: {
      en: "Enter current password to change password",
      si: "මුරපදය වෙනස් කිරීමට වත්මන් මුරපදය ඇතුළත් කරන්න",
      ta: "கடவுச்சொல்லை மாற்ற தற்போதைய கடவுச்சொல்லை உள்ளிடவும்",
    },
  },

  validationMessages: {
    required: {
      en: "This field is required",
      si: "මෙම ක්ෂේත්‍රය අවශ්‍යයි",
      ta: "இந்த புலம் தேவை",
    },
    firstNameRequired: {
      en: "First name is required",
      si: "මුල් නම අවශ්‍යයි",
      ta: "முதல் பெயர் தேவை",
    },
    lastNameRequired: {
      en: "Last name is required",
      si: "අවසාන නම අවශ්‍යයි",
      ta: "கடைசி பெயர் தேவை",
    },
    invalidEmail: {
      en: "Enter a valid email address",
      si: "වලංගු ඊමේල් ලිපිනයක් ඇතුළත් කරන්න",
      ta: "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்",
    },
    invalidPhone: {
      en: "Enter a valid phone number",
      si: "වලංගු දුරකථන අංකයක් ඇතුළත් කරන්න",
      ta: "சரியான தொலைபேசி எண்ணை உள்ளிடவும்",
    },
    passwordLength: {
      en: "Password must be at least 8 characters",
      si: "මුරපදය අවම වශයෙන් අක්ෂර 8ක් විය යුතුය",
      ta: "கடவுச்சொல் குறைந்தது 8 எழுத்துகள் இருக்க வேண்டும்",
    },
  },
};
