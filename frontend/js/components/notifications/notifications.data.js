const NotificationsData = {
  frequencyOptions: [
    {
      id: "realtime",
      value: {
        en: "Real-time",
        si: "තත්‍ය කාලීන",
        ta: "நிகழ்நேரம்",
      },
    },
    {
      id: "hourly",
      value: {
        en: "Hourly Digest",
        si: "පැයපාසා සාරාංශය",
        ta: "மணிநேர டைஜஸ்ட்",
      },
    },
    {
      id: "daily",
      value: {
        en: "Daily Digest",
        si: "දෛනික සාරාංශය",
        ta: "தினசரி டைஜஸ்ட்",
      },
    },
    {
      id: "weekly",
      value: {
        en: "Weekly Summary",
        si: "සතිපතා සාරාංශය",
        ta: "வாராந்திர சுருக்கம்",
      },
    },
  ],

  alertTypeOptions: [
    {
      id: "all",
      value: {
        en: "All Alerts",
        si: "සියලුම ඇඟවීම්",
        ta: "அனைத்து எச்சரிக்கைகள்",
      },
    },
    {
      id: "important",
      value: {
        en: "Important Only",
        si: "වැදගත් ඒවා පමණි",
        ta: "முக்கியமானவை மட்டும்",
      },
    },
    {
      id: "minimal",
      value: {
        en: "Minimal",
        si: "අවම",
        ta: "குறைந்தபட்சம்",
      },
    },
  ],

  labels: {
    emailNotifications: {
      en: "Email Notifications",
      si: "ඊමේල් දැනුම්දීම්",
      ta: "மின்னஞ்சல் அறிவிப்புகள்",
    },
    pushNotifications: {
      en: "Push Notifications",
      si: "පුෂ් දැනුම්දීම්",
      ta: "புஷ் அறிவிப்புகள்",
    },
    frequency: {
      en: "Notification Frequency",
      si: "දැනුම්දීම් සංඛ්‍යාතය",
      ta: "அறிவிப்பு அதிர்வெண்",
    },
    alertType: {
      en: "Alert Type",
      si: "ඇඟවීම් වර්ගය",
      ta: "எச்சரிக்கை வகை",
    },
    orderUpdates: {
      en: "Order Updates",
      si: "ඇණවුම් යාවත්කාලීන",
      ta: "ஆர்டர் புதுப்பிப்புகள்",
    },
    promotions: {
      en: "Promotions & Offers",
      si: "ප්‍රවර්ධන සහ දීමනා",
      ta: "விளம்பரங்கள் மற்றும் சலுகைகள்",
    },
    newsletter: {
      en: "Newsletter",
      si: "පුවත් ලිපිය",
      ta: "செய்திமடல்",
    },
    retailAlerts: {
      en: "Retail Alerts",
      si: "සිල්ලර ඇඟවීම්",
      ta: "சில்லறை விற்பனை எச்சரிக்கைகள்",
    },
    priceDropAlerts: {
      en: "Price Drop Alerts",
      si: "මිල පහත වැටීමේ ඇඟවීම්",
      ta: "விலை குறைப்பு எச்சரிக்கைகள்",
    },
    backInStock: {
      en: "Back in Stock Alerts",
      si: "නැවත තොගයේ ඇඟවීම්",
      ta: "மீண்டும் கிடைக்கும் எச்சரிக்கைகள்",
    },
    loyaltyPoints: {
      en: "Loyalty Points & Rewards",
      si: "පක්ෂපාත ලකුණු සහ ත්‍යාග",
      ta: "விசுவாச புள்ளிகள் மற்றும் வெகுமதிகள்",
    },
    newArrivals: {
      en: "New Arrivals in Favorites",
      si: "ප්‍රියතමයන්ගේ නව පැමිණීම්",
      ta: "விருப்பங்களில் புதிய வருகைகள்",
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

  messages: {
    loadError: {
      en: "Failed to load notification settings",
      si: "දැනුම්දීම් සැකසුම් පූරණය කිරීමට අසමත් විය",
      ta: "அறிவிப்பு அமைப்புகளை ஏற்ற முடியவில்லை",
    },
    saveSuccess: {
      en: "Notification settings saved successfully",
      si: "දැනුම්දීම් සැකසුම් සාර්ථකව සුරකින ලදී",
      ta: "அறிவிப்பு அமைப்புகள் வெற்றிகரமாக சேமிக்கப்பட்டன",
    },
    saveError: {
      en: "Failed to save notification settings",
      si: "දැනුම්දීම් සැකසුම් සුරැකීමට අසමත් විය",
      ta: "அறிவிப்பு அமைப்புகளைச் சேமிக்க முடியவில்லை",
    },
    formError: {
      en: "Please fix the errors in the form",
      si: "කරුණාකර ෆෝමයේ දෝෂ නිවැරදි කරන්න",
      ta: "படிவத்தில் உள்ள பிழைகளை சரிசெய்யவும்",
    },
  },
};
