let currentLat = null;
let currentLon = null;
let currentUnit = 'metric';
// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
    // --- DATA ---
    const langContent = {
        en: {
            app_title: "Agrinova", location_loading: "Loading Location...", location_unavailable: "Location Unavailable", 
            weather_title: "Weather Companion", 
            crop_pedia_title: "Crop Encyclopedia", crop_doctor_title: "Crop Doctor", market_prices_title: "Market Prices", 
            govt_news_title: "Government News", community_title: "Community Discussion", schemes_title: "Schemes & Finance", 
            search_crop: "Search for a crop...", details_overview: "Overview", details_sowing: "Sowing & Planting", 
            details_fertilizer: "Fertilizer Plan", details_watering: "Watering Guide", details_harvesting: "Harvesting", 
            upload_prompt: "Upload a photo of the affected plant leaf", analyzing: "Analyzing...", diagnosis: "Diagnosis", 
            view_posts: "View Posts", post_reply: "Post a Reply", your_name: "Your Name", your_message: "Your Message", 
            submit_post: "Submit Post", scheme_eligibility: "Eligibility", apply_now: "Apply Now", 
            select_channel: "Select Discussion Channel", details_climate: "Climate", details_soil: "Soil", 
            details_varieties: "Popular Varieties", details_pests: "Common Pests", details_diseases: "Common Diseases",
            enter_location: "Enter location manually", set_location: "Set Location", like: "Like", unlike: "Unlike", reply: "Reply",
            loading: "Loading", api_error: "Failed to load data. Please try again later.", view_more: "View More",
            details_humidity: "Humidity", details_wind: "Wind Speed", details_wind_direction: "Wind Direction",
            details_sunrise: "Sunrise", details_sunset: "Sunset", details_visibility: "Visibility",
            weather_alerts: "Weather Alerts", no_alerts: "No severe weather alerts at this time."
        },
        hi: {
            app_title: "एग्रीनोवा", location_loading: "स्थान लोड हो रहा है...", location_unavailable: "स्थान अनुपलब्ध", 
            weather_title: "मौसम साथी", crop_pedia_title: "फ़सल पीडिया", 
            crop_doctor_title: "फ़सल डॉक्टर", market_prices_title: "मंडी भाव", govt_news_title: "सरकारी समाचार", 
            community_title: "सामुदायिक चर्चा", schemes_title: "योजनाएं और वित्त",
            search_crop: "फ़सल खोजें...", details_overview: "विवरण", details_sowing: "बुवाई और रोपण", details_fertilizer: "उर्वरक योजना", 
            details_watering: "सिंचाई गाइड", details_harvesting: "कटाई", upload_prompt: "प्रभावित पौधे की पत्ती का फोटो अपलोड करें", 
            analyzing: "विश्लेषण हो रहा है...", diagnosis: "निदान", view_posts: "पोस्ट देखें", post_reply: "एक उत्तर पोस्ट करें", 
            your_name: "आपका नाम", your_message: "आपका संदेश", submit_post: "पोस्ट सबमिट करें", scheme_eligibility: "पात्रता", 
            apply_now: "अभी आवेदन करें", select_channel: "चर्चा चैनल चुनें", details_climate: "जलवायु", details_soil: "मिट्टी", 
            details_varieties: "लोकप्रिय किस्में", details_pests: "आम कीट", details_diseases: "आम रोग", 
            enter_location: "मैन्युअल रूप से स्थान दर्ज करें", set_location: "स्थान सेट करें", like: "पसंद", unlike: "नापसंद", reply: "जवाब दें", 
            loading: "लोड हो रहा है", api_error: "डेटा लोड करने में विफल। कृपया बाद में पुनः प्रयास करें।", view_more: "और देखें",
            details_humidity: "नमी", details_wind: "हवा की गति", details_wind_direction: "हवा की दिशा",
            details_sunrise: "सूर्योदय", details_sunset: "सूर्यास्त", details_visibility: "दृश्यता",
            weather_alerts: "मौसम चेतावनी", no_alerts: "इस समय कोई गंभीर मौसम चेतावनी नहीं है।"
        },
        bn: {
            app_title: "এগ্রিনোভা", location_loading: "অবস্থান লোড হচ্ছে...", location_unavailable: "অবস্থান অনুপলব্ধ", 
            weather_title: "আবহাওয়া সঙ্গী", crop_pedia_title: "ফসল বিশ্বকোষ", 
            crop_doctor_title: "ফসল ডাক্তার", market_prices_title: "বাজার দর", govt_news_title: "সরকারি খবর", 
            community_title: "সম্প্রদায় আলোচনা", schemes_title: "প্রকল্প ও অর্থ",
            search_crop: "শস্য অনুসন্ধান করুন...", details_overview: "ওভারভিউ", details_sowing: "বপন ও রোপণ", details_fertilizer: "সার পরিকল্পনা", 
            details_watering: "জল দেওয়ার গাইড", details_harvesting: "ফসল কাটা", upload_prompt: "আক্রান্ত গাছের পাতার একটি ফটো আপলোড করুন", 
            analyzing: "বিশ্লেষণ করা হচ্ছে...", diagnosis: "নির্ণয়", view_posts: "পোস্ট দেখুন", post_reply: "একটি উত্তর পোস্ট করুন", 
            your_name: "আপনার নাম", your_message: "আপনার বার্তা", submit_post: "পোস্ট জমা দিন", scheme_eligibility: "যোগ্যতা", 
            apply_now: "এখনই আবেদন করুন", select_channel: "আলোচনা চ্যানেল নির্বাচন করুন", details_climate: "জলবায়ু", details_soil: "মাটি", 
            details_varieties: "জনপ্রিয় জাত", details_pests: "সাধারণ কীটপতঙ্গ", details_diseases: "সাধারণ রোগ", 
            enter_location: "ম্যানুয়ালি অবস্থান লিখুন", set_location: "অবস্থান সেট করুন", like: "পছন্দ", unlike: "অপছন্দ", reply: "উত্তর", 
            loading: "লোড হচ্ছে", api_error: "ডেটা লোড করতে ব্যর্থ। পরে আবার চেষ্টা করুন।", view_more: "আরও দেখুন",
            details_humidity: "আর্দ্রতা", details_wind: "বাতাসের গতি", details_wind_direction: "বাতাসের দিক",
            details_sunrise: "সূর্যোদয়", details_sunset: "সূর্যাস্ত", details_visibility: "দৃশ্যমানতা",
            weather_alerts: "আবহাওয়া সতর্কতা", no_alerts: "এই মুহূর্তে কোনও গুরুতর আবহাওয়া সতর্কতা নেই।"
        },
        ta: { 
            app_title: "அக்ரினோவா", location_loading: "இருப்பிடம் ஏற்றப்படுகிறது...", location_unavailable: "இருப்பிடம் கிடைக்கவில்லை", 
            weather_title: "வானிலை துணை", 
            crop_pedia_title: "பயிர் கலைக்களஞ்சியம்", crop_doctor_title: "பயிர் மருத்துவர்", market_prices_title: "சந்தை விலைகள்", 
            govt_news_title: "அரசு செய்திகள்", community_title: "சமூக கலந்துரையாடல்", schemes_title: "திட்டங்கள் & நிதி", 
            search_crop: "பயிர் தேடுங்கள்...", details_overview: "பார்வை", details_sowing: "விதைத்தல் & நடுதல்", 
            details_fertilizer: "உரத் திட்டம்", details_watering: "நீர்ப்பாசன வழிகாட்டி", details_harvesting: "அறுவடை", 
            upload_prompt: "பாதிக்கப்பட்ட தாவர இலையின் புகைப்படத்தை பதிவேற்றுக", analyzing: "பகுப்பாய்வு செய்யப்படுகிறது...", 
            diagnosis: "நோய் கண்டறிதல்", view_posts: "இடுகைகளைக் காண்க", post_reply: "பதிலை இடுகையிடவும்", your_name: "உங்கள் பெயர்", 
            your_message: "உங்கள் செய்தி", submit_post: "இடுகையை சமர்ப்பிக்கவும்", scheme_eligibility: "தகுதி", 
            apply_now: "இப்போதே விண்ணப்பிக்கவும்", select_channel: "விவாதம் சேனலைத் தேர்ந்தெடுக்கவும்", details_climate: "காலநிலை", 
            details_soil: "மண்", details_varieties: "பிரபலமான வகைகள்", details_pests: "பொதுவான பூச்சிகள்", 
            details_diseases: "பொதுவான நோய்கள்", enter_location: "கைமுறையாக இடத்தை உள்ளிடவும்", set_location: "இடத்தை அமைக்கவும்",
            like: "விரும்புகிறேன்", unlike: "விரும்பவில்லை", reply: "பதில்", loading: "லோடிங்", api_error: "தரவை ஏற்ற முடியவில்லை। பின்னர் மீண்டும் முயற்சிக்கவும்।", view_more: "மேலும் காண்க",
            details_humidity: "ஈரப்பதம்", details_wind: "காற்று வேகம்", details_wind_direction: "காற்று திசை",
            details_sunrise: "சூரிய உதயம்", details_sunset: "சூரிய அஸ்தமனம்", details_visibility: "தெரிவுத்திறன்",
            weather_alerts: "வானிலை எச்சரிக்கைகள்", no_alerts: "தற்போது கடுமையான வானிலை எச்சரிக்கைகள் எதுவும் இல்லை."
        },
        te: { 
            app_title: "అగ్రినోవా", location_loading: "స్థానం లోడ్ అవుతోంది...", location_unavailable: "స్థానం అందుబాటులో లేదు", 
            weather_title: "వాతావరణ సహచరుడు", crop_pedia_title: "పంట ఎన్సైక్లోపీడియా", 
            crop_doctor_title: "పంట డాక్టర్", market_prices_title: "మార్కెట్ ధరలు", govt_news_title: "ప్రభుత్వ వార్తలు", 
            community_title: "సంఘం చర్చ", schemes_title: "పథకాలు & ఆర్థికం", 
            search_crop: "పంట కోసం శోధించండి...", details_overview: "అవలోకన", details_sowing: "విత్తడం & నాటడం", 
            details_fertilizer: "ఎరువు ప్రణాళిక", details_watering: "నీటి గైడ్", details_harvesting: "కోత", 
            upload_prompt: "బాధిత మొక్క యొక్క ఆకు ఫోటోను అప్లోడ్ చేయండి", analyzing: "విశ్లేషిస్తోంది...", diagnosis: "నిర్ధారణ", 
            view_posts: "పోస్ట్లను వీక్షించండి", post_reply: "జవాబు పోస్ట్ చేయండి", your_name: "మీ పేరు", your_message: "మీ సందేశం", 
            submit_post: "పోస్ట్ సమర్పించండి", scheme_eligibility: "అర్హత", 
            apply_now: "ఇప్పుడే దరఖాస్తు చేసుకోండి", select_channel: "చర్చా ఛానెల్ని ఎంచుకోండి", details_climate: "వాతావరణం", 
            details_soil: "నేల", details_varieties: "ప్రసిద్ధ రకాలు", details_pests: "సాధారణ కీటకాలు", details_diseases: "సాధారణ వ్యాధులు", 
            enter_location: "స్థానాన్ని మానవీయంగా నమోదు చేయండి", set_location: "స్థానాన్ని సెట్ చేయండి", like: "ఇష్టం", unlike: "ఇష్టం లేదు", reply: "ప్రత్యుత్తరం", 
            loading: "లోడ్ అవుతోంది", api_error: "డేటా లోడ్ చేయడంలో విఫలమైంది। తర్వాత మళ్లీ ప్రయత్నించండి।", view_more: "మరింత వీక్షించండి",
            details_humidity: "ఆర్ద్రత", details_wind: "గాలి వేగం", details_wind_direction: "గాలి దిశ",
            details_sunrise: "సూర్యోదయం", details_sunset: "సూర్యాస్తమయం", details_visibility: "దృశ్యమానత",
            weather_alerts: "వాతావరణ హెచ్చరికలు", no_alerts: "ప్రస్తుతం తీవ్రమైన వాతావరణ హెచ్చరికలు లేవు."
        }
    };

    const db = {
        crops: {
            rice: { 
                en: { name: 'Rice', overview: 'A staple food for over half of the world\'s population.', climate: 'Hot and humid climate. Temperature between 20°C to 40°C.', soil: 'Clayey loam soils are best. pH should be between 5.5 to 6.5.', varieties: 'Basmati, IR-64, Ponni, Sona Masuri', sowing: 'June-July (Kharif)', fertilizer: 'NPK 120:60:60 kg/ha', watering: 'Needs abundant water, field should be flooded (2-5cm).', harvesting: 'November-December', pests: 'Stem borer, Gall midge, Brown planthopper', diseases: 'Blast, Sheath blight, Bacterial leaf blight' }, 
                hi: { name: 'चावल', overview: 'दुनिया की आधी से अधिक आबादी के लिए एक मुख्य भोजन।', climate: 'गर्म और आर्द्र जलवायु। तापमान 20°C से 40°C के बीच।', soil: 'चिकनी दोमट मिट्टी सबसे अच्छी है। पीएच 5.5 से 6.5 के बीच होना चाहिए।', varieties: 'बासमती, आईआर-64, पोन्नी, सोना मसूरी', sowing: 'जून-जुलाई (खरीफ)', fertilizer: 'एनपीके 120:60:60 किग्रा/हेक्टेयर', watering: 'भरपूर पानी चाहिए, खेत में पानी भरा होना चाहिए (2-5 सेमी)।', harvesting: 'नवंबर-दिसंबर', pests: 'तना छेदक, गॉल मिज, भूरा फुदका', diseases: 'ब्लास्ट, शीथ ब्लाइट, बैक्टीरियल लीफ ब्लाइट' } 
            },
            wheat: { 
                en: { name: 'Wheat', overview: 'A primary cereal crop grown worldwide for its grain.', climate: 'Cool and dry climate. Ideal temperature for growth is 15°C to 20°C.', soil: 'Well-drained loamy soils are ideal. pH 6.0 to 7.5.', varieties: 'PBW-343, HD-2967, Shriram Super', sowing: 'October-November (Rabi)', fertilizer: 'NPK 150:75:75 kg/ha', watering: 'Critical stages at Crown Root Initiation (CRI), tillering, and grain filling.', harvesting: 'March-April', pests: 'Aphids, Termites', diseases: 'Rust (Yellow, Brown, Black), Smut, Powdery mildew' }, 
                hi: { name: 'गेहूँ', overview: 'एक प्रमुख अनाज फसल जो दुनिया भर में अपने दाने के लिए उगाई जाती है।', climate: 'ठंडी और शुष्क जलवायु। विकास के लिए आदर्श तापमान 15°C से 20°C है।', soil: 'अच्छी जल निकासी वाली दोमट मिट्टी आदर्श है। पीएच 6.0 से 7.5।', varieties: 'पीबीडब्ल्यू-343, एचडी-2967, श्रीराम सुपर', sowing: 'अक्टूबर-नवंबर (रबी)', fertilizer: 'एनपीके 150:75:75 किग्रा/हेक्टेयर', watering: 'क्राउन रूट इनिशिएशन (सीआरआई), टिलरिंग और दाना भरने पर महत्वपूर्ण चरण।', harvesting: 'मार्च-अप्रैल', pests: 'एफिड्स, दीमक', diseases: 'रस्ट (पीला, भूरा, काला), स्मट, पाउडरी मिल्ड्यू' } 
            },
            cotton: { 
                en: { name: 'Cotton', overview: 'A fiber crop of great economic importance, also known as "White Gold".', climate: 'Warm climate with long frost-free period. Min temperature 21°C.', soil: 'Deep, well-drained black cotton soils are best.', varieties: 'BT Cotton, MCU-5, Suvin', sowing: 'April-May', fertilizer: 'NPK 80:40:40 kg/ha', watering: 'Moderate, avoid waterlogging. Sensitive to moisture stress during flowering.', harvesting: 'October-January', pests: 'Bollworm (Pink, Spotted), Whitefly, Aphids', diseases: 'Wilt, Root rot, Leaf spot' }, 
                hi: { name: 'कपास', overview: 'महान आर्थिक महत्व की एक रेशेदार फसल, जिसे "सफेद सोना" भी कहा जाता है।', climate: 'लंबी ठंढ-मुक्त अवधि के साथ गर्म जलवायु। न्यूनतम तापमान 21°C।', soil: 'गहरी, अच्छी जल निकासी वाली काली कपास मिट्टी सबसे अच्छी होती है।', varieties: 'बीटी कॉटन, एमसीयू-5, সুवিন', sowing: 'अप्रैल-मई', fertilizer: 'एनपीके 80:40:40 किग्रा/हेक्टेयर', watering: 'मध्यम, जलभराव से बचें। फूल आने के दौरान नमी के तनाव के प्रति संवेदनशील।', harvesting: 'अक्टूबर-जनवरी', pests: 'बोलवर्म (गुलाबी, धब्बेदार), सफेद मक्खी, एफिड्स', diseases: 'विल्ट, जड़ सड़न, पत्ती धब्बा' } 
            },
            sugarcane: { 
                en: { name: 'Sugarcane', overview: 'A tall perennial grass used for sugar production and biofuels.', climate: 'Hot and humid climate with high rainfall.', soil: 'Well-drained loamy soil with neutral pH.', varieties: 'Co 86032, Co 0238', sowing: 'February-March', fertilizer: 'NPK 250:80:120 kg/ha', watering: 'High water requirement throughout the year.', harvesting: 'December-March (after 10-12 months)', pests: 'Early shoot borer, Top borer, Whitefly', diseases: 'Red rot, Smut, Wilt' }, 
                hi: { name: 'गन्ना', overview: 'चीनी उत्पादन और जैव ईंधन के लिए इस्तेमाल की जाने वाली एक लंबी बारहमासी घास।', climate: 'उच्च वर्षा के साथ गर्म और आर्द्र जलवायु।', soil: 'तटस्थ पीएच के साथ अच्छी जल निकासी वाली दोमट मिट्टी।', varieties: 'को 86032, को 0238', sowing: 'फरवरी-मार्च', fertilizer: 'एनपीके 250:80:120 किग्रा/हेक्टेयर', watering: 'साल भर पानी की उच्च आवश्यकता।', harvesting: 'दिसंबर-मार्च (10-12 महीने बाद)', pests: 'अर्ली शूट बोरर, टॉप बोरर, सफेद मक्खी', diseases: 'रेड रॉट, स्मट, विल्ट' } 
            },
            maize: {
                en: { name: 'Maize (Corn)', overview: 'A versatile cereal grain used for food, feed, and industrial products.', climate: 'Warm and sunny weather. Requires temperature from 21°C to 27°C.', soil: 'Well-drained, deep loam and silt loam soils.', varieties: 'Pioneer 3396, Dekalb 900M Gold', sowing: 'June-July (Kharif) & Oct-Nov (Rabi)', fertilizer: 'NPK 120:60:40 kg/ha', watering: 'Critical stages are tasseling and silking.', harvesting: '3-4 months after sowing', pests: 'Stem borer, Fall armyworm', diseases: 'Leaf blight, Downy mildew' },
                hi: { name: 'मक्का', overview: 'भोजन, चारा और औद्योगिक उत्पादों के लिए उपयोग किया जाने वाला एक बहुमुखी अनाज।', climate: 'गर्म और धूप वाला मौसम। 21°C से 27°C तक तापमान की आवश्यकता होती है।', soil: 'अच्छी जल निकासी वाली, गहरी दोमट और सिल्ट दोमट मिट्टी।', varieties: 'पायनियर 3396, डेकाल्ब 900M गोल्ड', sowing: 'जून-जुलाई (खरीफ) और अक्टूबर-नवंबर (रबी)', fertilizer: 'एनपीके 120:60:40 किग्रा/हेक्टेयर', watering: 'महत्वपूर्ण चरण टैसलिंग और सिल्किंग हैं।', harvesting: 'बुवाई के 3-4 महीने बाद', pests: 'तना छेदक, फॉल आर्मीवर्म', diseases: 'पत्ती झुलसा, डाउनी मिल्ड्यू' }
            }
        },
        market: {
            rice: { en: { Kakinada: 2300, Rajahmundry: 2250, Eluru: 2280 }, hi: { काकीनाडा: 2300, राजमुंदरी: 2250, एलुरु: 2280 } },
            wheat: { en: { Kakinada: 2100, Rajahmundry: 2120, Eluru: 2110 }, hi: { काकीनाडा: 2100, राजमुंदरी: 2120, एलुरु: 2110 } },
            cotton: { en: { Kakinada: 5600, Rajahmundry: 5550, Eluru: 5580 }, hi: { काकीनाडा: 5600, राजमुंदरी: 5550, एलुरु: 5580 } },
            sugarcane: { en: { Kakinada: 3200, Rajahmundry: 3150, Eluru: 3180 }, hi: { काकीनाडा: 3200, राजमुंदरी: 3150, एलुरु: 3180 } },
            maize: { en: { Kakinada: 1800, Rajahmundry: 1850, Eluru: 1820 }, hi: { काकीनाडा: 1800, राजमुंदरी: 1850, एलुरु: 1820 } }
        },
        news: {
            en: [
                {
                    title: 'MSP for Kharif Crops Increased', 
                    summary: 'The government has announced a 5% increase in the Minimum Support Price for all Kharif crops.', 
                    full_story: 'In a major move to support farmers, the Ministry of Agriculture announced on Friday that the Minimum Support Price (MSP) for all Kharif crops, including rice, maize, and pulses, has been increased by an average of 5% for the upcoming season. This decision is expected to help boost farmers\' income and encourage crop diversification.', 
                    link: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1960243'
                },
                {
                    title: 'New Subsidy on Solar Pumps', 
                    summary: 'A 30% subsidy is now available for farmers installing solar-powered water pumps.', 
                    full_story: 'The government has launched a new scheme to promote the use of renewable energy in agriculture. Under this program, farmers are eligible for a 30% subsidy on the purchase and installation of solar-powered water pumps. This initiative aims to reduce electricity consumption and provide a sustainable solution for irrigation in rural areas.', 
                    link: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1928076'
                },
                {
                    title: 'Weather Advisory: Heavy Rains Expected', 
                    summary: 'The IMD has issued a warning for heavy rainfall in coastal regions for the next 48 hours.', 
                    full_story: 'The India Meteorological Department (IMD) has issued a red alert for heavy to very heavy rainfall in the coastal regions. Farmers in these areas are advised to take necessary precautions to protect their standing crops. The advisory recommends securing harvested produce and ensuring proper drainage in fields to prevent waterlogging.', 
                    link: 'https://mausam.imd.gov.in/'
                }
            ],
            hi: [
                {
                    title: 'खरीफ फसलों के लिए एमएस्पी बढ़ाया गया', 
                    summary: 'सरकार ने सभी खरीफ फसलों के न्यूनतम समर्थन मूल्य में 5% की वृद्धि की घोषणा की है।', 
                    full_story: 'किसानों का समर्थन करने के लिए एक बड़े कदम में, कृषि मंत्रालय ने शुक्रवार को घोषणा की कि आगामी सीजन के लिए चावल, मक्का और दालों सहित सभी खरीफ फसलों के न्यूनतम समर्थन मूल्य (एमएसपी) में औसतन 5% की वृद्धि की गई है। इस फैसले से किसानों की आय बढ़ाने और फसल विविधीकरण को प्रोत्साहित करने में मदद मिलने की उम्मीद है।', 
                    link: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1960243'
                },
                {
                    title: 'सोलर पंप पर नई सब्सिडी', 
                    summary: 'सौर ऊर्जा से चलने वाले पानी के पंप लगाने वाले किसानों के लिए अब 30% सब्सिडी उपलब्ध है।', 
                    full_story: 'सरकार ने कृषि में नवीकरणीय ऊर्जा के उपयोग को बढ़ावा देने के लिए एक नई योजना शुरू की है। इस कार्यक्रम के तहत, किसान सौर ऊर्जा से चलने वाले पानी के पंपों की खरीद और स्थापना पर 30% सब्सिडी के पात्र हैं। इस पहल का उद्देश्य बिजली की खपत को कम करना और ग्रामीण क्षेत्रों में सिंचाई के लिए एक स्थायी समाधान प्रदान करना है।', 
                    link: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1928076'
                },
                {
                    title: 'मौसम सलाह: भारी बारिश की उम्मीद', 
                    summary: 'आईएमडी ने अगले 48 घंटों के लिए तटीय क्षेत्रों में भारी बारिश की चेतावनी जारी की है।', 
                    full_story: 'भारतीय मौसम विज्ञान विभाग (आईएमडी) ने तटीय क्षेत्रों में भारी से बहुत भारी बारिश के लिए रेड अलर्ट जारी किया है। इन क्षेत्रों के किसानों को अपनी खड़ी फसलों की सुरक्षा के लिए आवश्यक सावधानी बरतने की सलाह दी जाती है। परामर्श में कटाई किए गए उत्पाद को सुरक्षित करने और जलजमाव को रोकने के लिए खेतों में उचित जल निकासी सुनिश्चित करने की सिफारिश की जाती है।', 
                    link: 'https://mausam.imd.gov.in/'
                }
            ]
        },
        community: {
            'wheat-farming': {
                en: { title: 'Wheat Farming', posts: [{id: 1, author: 'Ramesh K.', content: 'How to control yellow rust?', likes: 5, replies: [{author: 'Sita Devi', content: 'Use a recommended fungicide spray.', likes: 2}]}, {id: 2, author: 'Ajay S.', content: 'When is the best time to harvest wheat?', likes: 3, replies: []}] },
                hi: { title: 'गेहूं की खेती', posts: [{id: 1, author: 'रमेश के.', content: 'पीला रतुआ को कैसे नियंत्रित करें?', likes: 5, replies: [{author: 'सीता देवी', content: 'अनुशंसित फफूंदनाशक स्प्रे का प्रयोग करें।', likes: 2}]}, {id: 2, author: 'अजय एस.', content: 'गेहूं की कटाई का सबसे अच्छा समय कब है?', likes: 3, replies: []}] }
            },
            'rice-paddy': {
                en: { title: 'Rice Paddy', posts: [{id: 1, author: 'Ganesh', content: 'What is the ideal water level for paddy fields?', likes: 7, replies: [{author: 'Lakshmi', content: 'Maintain 2-5 cm of water throughout the vegetative stage.', likes: 4}]}, {id: 2, author: 'Priya M.', content: 'Best rice varieties for heavy rainfall regions?', likes: 2, replies: []}] },
                hi: { title: 'धान की खेती', posts: [{id: 1, author: 'गणेश', content: 'धान के खेतों के लिए आदर्श जल स्तर क्या है?', likes: 7, replies: [{author: 'लक्ष्मी', content: 'वानस्पतिक चरण के दौरान 2-5 सेमी पानी बनाए रखें।', likes: 4}]}, {id: 2, author: 'प्रिया एम.', content: 'भारी वर्षा वाले क्षेत्रों के लिए सर्वोत्तम धान की किस्में?', likes: 2, replies: []}] }
            }
        },
        schemes: {
            'pm-kisan': { en: { title: 'PM-Kisan Samman Nidhi', description: 'A government scheme with the objective to supplement the financial needs of all landholding farmers.', eligibility: 'All landholding farmer families.', link: 'https://fw.pmkisan.gov.in/RegistrationForm.aspx?utm_source=chatgpt.com' }, hi: { title: 'पीएम-किसान सम्मान निधि', description: 'सभी भूमिधारक किसानों की वित्तीय जरूरतों को पूरा करने के उद्देश्य से एक सरकारी योजना।', eligibility: 'सभी भूमि�धारक किसान परिवार।', link: '#' } },
            'fasal-bima': { en: { title: 'Pradhan Mantri Fasal Bima Yojana', description: 'Provides insurance coverage and financial support to the farmers in the event of failure of any of the notified crops.', eligibility: 'All farmers including sharecroppers and tenant farmers.', link: 'https://pmfby.gov.in/selfRegistration' }, hi: { title: 'प्रधानमंत्री फसल बीमा योजना', description: 'किसी भी अधिसूचित फसल के खराब होने की स्थिति में किसानों को बीमा कवरेज और वित्तीय सहायता प्रदान करता है।', eligibility: 'बटाईदारों और काश्तकार किसानों सहित सभी किसान।', link: '#' } }
        }
    };
    
    // Simulating user data to track liked posts
    const userLikes = new Set(); 

    const DOM = {
        languageSelect: document.getElementById('language-select'),
        locationText: document.getElementById('location-text'),
        moduleView: document.getElementById('module-view'),
        moduleBody: document.getElementById('module-body'),
        closeModuleBtn: document.getElementById('close-module-btn'),
        manualLocationInput: document.getElementById('manual-location-input'),
        submitManualLocation: document.getElementById('submit-manual-location'),
        editLocationBtn: document.getElementById('edit-location-btn'),
        locationManual: document.getElementById('location-manual'),
        cropModeDiv: document.getElementById('crop-mode'),
    };
    let currentLang = 'en';
    let currentLocation = null;

    // Add these global variables
    let currentLat = null;
    let currentLon = null;
    let currentUnit = 'metric'; // Default to metric units

    // Fallback translation function
    function getTranslation(key, lang) {
        if (langContent[lang] && langContent[lang][key]) {
            return langContent[lang][key];
        } else if (langContent['en'][key]) {
            return langContent['en'][key];
        }
        return key; // Return the key itself if no translation found
    }

    function updateLanguage(lang) {
        currentLang = lang;
        document.querySelectorAll('[data-lang]').forEach(el => {
            const key = el.getAttribute('data-lang');
            el.innerText = getTranslation(key, lang);
        });
        document.documentElement.lang = lang;
        
        // Update manual location placeholder
        if (DOM.manualLocationInput) {
            DOM.manualLocationInput.placeholder = getTranslation('enter_location', lang);
        }
        if (DOM.submitManualLocation) {
            DOM.submitManualLocation.innerText = getTranslation('set_location', lang);
        }
    }
    
    function renderModule(moduleName) {
        let content = '';
        const lang = currentLang;

        switch (moduleName) {
            case 'weather':
                content = `
                    <h2 class="module-title">${getTranslation('weather_title', lang)}</h2>
                    <div id="weather-content">
                        <div class="spinner"></div> ${getTranslation('loading', lang)}
                    </div>`;
                break;
            case 'crop-pedia':
                const crops = Object.keys(db.crops).map(key => `<li class="list-item" data-crop="${key}">${db.crops[key][lang]?.name || db.crops[key]['en'].name}</li>`).join('');
                content = `<h2 class="module-title">${getTranslation('crop_pedia_title', lang)}</h2><input type="search" id="crop-search" class="search-bar" placeholder="${getTranslation('search_crop', lang)}"><ul class="item-list">${crops}</ul><div id="crop-details"></div>`;
                break;
            case 'market-prices':
                 content = `<h2 class="module-title">${getTranslation('market_prices_title', lang)}</h2><div id="market-content"><div class="spinner"></div> ${getTranslation('loading', lang)}</div>`;
                 break;
            case 'govt-news':
                const newsItems = db.news[lang]?.map((news, index) => `<li class="list-item" data-index="${index}">${news.title}</li>`) || db.news['en'].map((news, index) => `<li class="list-item" data-index="${index}">${news.title}</li>`);
                content = `<h2 class="module-title">${getTranslation('govt_news_title', lang)}</h2><ul class="item-list">${newsItems.join('')}</ul><div id="news-summary" class="result-box"></div>`;
                break;
            case 'community':
                const channelOptions = Object.keys(db.community).map(key => `<option value="${key}">${db.community[key][lang]?.title || db.community[key]['en'].title}</option>`).join('');
                content = `<h2 class="module-title">${getTranslation('community_title', lang)}</h2><div class="form-group"><label for="channel-select">${getTranslation('select_channel', lang)}:</label><select id="channel-select" class="form-input">${channelOptions}</select></div><div id="post-list" class="post-list"></div><div class="post-input"><input type="text" id="post-author" class="form-input" placeholder="${getTranslation('your_name', lang)}"><textarea id="post-content" class="form-input" placeholder="${getTranslation('your_message', lang)}"></textarea><button id="submit-post-btn" class="action-btn">${getTranslation('submit_post', lang)}</button></div>`;
                break;
            case 'schemes':
                 const schemeItems = Object.keys(db.schemes).map(key => `<li class="list-item" data-scheme="${key}">${db.schemes[key][lang]?.title || db.schemes[key]['en'].title}</li>`).join('');
                 content = `<h2 class="module-title">${getTranslation('schemes_title', lang)}</h2><ul class="item-list">${schemeItems}</ul><div id="scheme-details" class="result-box"></div>`;
                 break;
            default:
                content = `<h2>Module not found</h2>`;
        }
        DOM.moduleBody.innerHTML = content;
        DOM.moduleView.style.display = 'flex';
        
        // Load API data for relevant modules
        if (moduleName === 'weather') {
            fetchWeatherData();
        } else if (moduleName === 'market-prices') {
            fetchMarketData();
        } else {
            addModuleEventListeners(moduleName);
        }
    }

    function addModuleEventListeners(moduleName) {
        const lang = currentLang;
        switch (moduleName) {
            case 'crop-pedia':
                const searchInput = document.getElementById('crop-search');
                const cropItems = DOM.moduleBody.querySelectorAll('.list-item');
                searchInput.addEventListener('input', e => {
                    const searchTerm = e.target.value.toLowerCase();
                    cropItems.forEach(item => {
                        const cropName = item.textContent.toLowerCase();
                        item.style.display = cropName.includes(searchTerm) ? 'block' : 'none';
                    });
                });
                cropItems.forEach(item => item.addEventListener('click', e => {
                    const cropKey = e.target.dataset.crop;
                    const data = db.crops[cropKey][lang] || db.crops[cropKey]['en'];
                    const detailsHTML = `
                        <h3>${data.name}</h3>
                        <p><strong>${getTranslation('details_overview', lang)}:</strong> ${data.overview}</p>
                        <p><strong>${getTranslation('details_climate', lang)}:</strong> ${data.climate}</p>
                        <p><strong>${getTranslation('details_soil', lang)}:</strong> ${data.soil}</p>
                        <p><strong>${getTranslation('details_varieties', lang)}:</strong> ${data.varieties}</p>
                        <p><strong>${getTranslation('details_sowing', lang)}:</strong> ${data.sowing}</p>
                        <p><strong>${getTranslation('details_fertilizer', lang)}:</strong> ${data.fertilizer}</p>
                        <p><strong>${getTranslation('details_watering', lang)}:</strong> ${data.watering}</p>
                        <p><strong>${getTranslation('details_harvesting', lang)}:</strong> ${data.harvesting}</p>
                        <p><strong>${getTranslation('details_pests', lang)}:</strong> ${data.pests}</p>
                        <p><strong>${getTranslation('details_diseases', lang)}:</strong> ${data.diseases}</p>
                    `;
                    document.getElementById('crop-details').innerHTML = detailsHTML;
                }));
                break;
            case 'market-prices':
                // This will be handled by fetchMarketData
                break;
            case 'govt-news':
                const newsSummaryDiv = document.getElementById('news-summary');
                DOM.moduleBody.querySelectorAll('.list-item').forEach(item => {
                    item.addEventListener('click', e => {
                        const index = e.target.dataset.index;
                        const newsItem = db.news[lang][index] || db.news['en'][index];
                        newsSummaryDiv.innerHTML = `
                            <h3>${newsItem.title}</h3>
                            <p>${newsItem.summary}</p>
                            <a href="${newsItem.link}" target="_blank" class="action-btn small-btn">${getTranslation('view_more', lang)}</a>
                        `;
                    });
                });
                break;
            case 'community':
                const channelSelect = document.getElementById('channel-select');
                const postList = document.getElementById('post-list');
                const updatePosts = () => {
                    const channel = channelSelect.value;
                    const posts = (db.community[channel][lang] || db.community[channel]['en']).posts;
                    postList.innerHTML = posts.map(p => {
                        const isLiked = userLikes.has(p.id);
                        const likeIcon = isLiked ? 'heart' : 'thumbs-up';
                        const likeText = isLiked ? getTranslation('unlike', lang) : getTranslation('like', lang);
                        const likeClass = isLiked ? 'liked' : '';
                        return `
                            <div class="post" data-id="${p.id}">
                                <div class="post-author">${p.author}</div>
                                <div class="post-content">${p.content}</div>
                                <div class="post-actions">
                                    <button class="post-action-btn like-btn ${likeClass}" data-id="${p.id}">
                                        <i data-lucide="${likeIcon}"></i> <span class="like-count">${p.likes}</span>
                                    </button>
                                    <button class="post-action-btn reply-btn" data-id="${p.id}">
                                        <i data-lucide="reply"></i> ${getTranslation('reply', lang)}
                                    </button>
                                </div>
                                ${p.replies && p.replies.length > 0 ? `
                                    <div class="replies">
                                        ${p.replies.map(r => `
                                            <div class="reply">
                                                <div class="post-author">${r.author}</div>
                                                <div class="post-content">${r.content}</div>
                                                <div class="post-actions">
                                                    <button class="post-action-btn like-btn">
                                                        <i data-lucide="thumbs-up"></i> <span class="like-count">${r.likes}</span>
                                                    </button>
                                                </div>
                                            </div>
                                        `).join('')}
                                    </div>
                                ` : ''}
                                <div class="reply-form" id="reply-form-${p.id}" style="display: none;">
                                    <input type="text" class="form-input" placeholder="${getTranslation('your_name', lang)}">
                                    <textarea class="form-input" placeholder="${getTranslation('your_message', lang)}"></textarea>
                                    <button class="action-btn submit-reply-btn">${getTranslation('post_reply', lang)}</button>
                                </div>
                            </div>
                        `;
                    }).join('');
                    
                    lucide.createIcons();
                    
                    document.querySelectorAll('.like-btn').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const postId = parseInt(this.dataset.id);
                            const likeCountSpan = this.querySelector('.like-count');
                            const currentLikes = parseInt(likeCountSpan.textContent);
                            const isLiked = userLikes.has(postId);
                            const icon = this.querySelector('i');

                            if (isLiked) {
                                userLikes.delete(postId);
                                likeCountSpan.textContent = currentLikes - 1;
                                this.classList.remove('liked');
                                icon.setAttribute('data-lucide', 'thumbs-up');
                            } else {
                                userLikes.add(postId);
                                likeCountSpan.textContent = currentLikes + 1;
                                this.classList.add('liked');
                                icon.setAttribute('data-lucide', 'heart');
                            }
                            lucide.createIcons();
                        });
                    });
                    
                    document.querySelectorAll('.reply-btn').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const postId = this.dataset.id;
                            const replyForm = document.getElementById(`reply-form-${postId}`);
                            replyForm.style.display = replyForm.style.display === 'none' ? 'block' : 'none';
                        });
                    });
                    
                    document.querySelectorAll('.submit-reply-btn').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const authorInput = this.parentElement.querySelector('input');
                            const contentInput = this.parentElement.querySelector('textarea');
                            
                            if (contentInput.value) {
                                const author = authorInput.value || 'Anonymous';
                                const replyHTML = `
                                    <div class="reply">
                                        <div class="post-author">${author}</div>
                                        <div class="post-content">${contentInput.value}</div>
                                        <div class="post-actions">
                                            <button class="post-action-btn like-btn">
                                                <i data-lucide="thumbs-up"></i> <span class="like-count">0</span>
                                            </button>
                                        </div>
                                    </div>
                                `;
                                
                                const repliesContainer = this.parentElement.previousElementSibling;
                                if (repliesContainer && repliesContainer.classList.contains('replies')) {
                                    repliesContainer.innerHTML += replyHTML;
                                } else {
                                    this.closest('.post').insertAdjacentHTML('beforeend', `<div class="replies">${replyHTML}</div>`);
                                }
                                
                                contentInput.value = '';
                                authorInput.value = '';
                                this.parentElement.style.display = 'none';
                                
                                lucide.createIcons();
                            }
                        });
                    });
                };
                channelSelect.addEventListener('change', updatePosts);
                document.getElementById('submit-post-btn').addEventListener('click', () => {
                    const author = document.getElementById('post-author').value || 'Anonymous';
                    const content = document.getElementById('post-content').value;
                    if (content) {
                        const newPost = {
                            id: Date.now(),
                            author: author,
                            content: content,
                            likes: 0,
                            replies: []
                        };
                        postList.innerHTML = `
                            <div class="post" data-id="${newPost.id}">
                                <div class="post-author">${newPost.author}</div>
                                <div class="post-content">${newPost.content}</div>
                                <div class="post-actions">
                                    <button class="post-action-btn like-btn" data-id="${newPost.id}">
                                        <i data-lucide="thumbs-up"></i> <span class="like-count">0</span>
                                    </button>
                                    <button class="post-action-btn reply-btn" data-id="${newPost.id}">
                                        <i data-lucide="reply"></i> ${getTranslation('reply', lang)}
                                    </button>
                                </div>
                                <div class="reply-form" id="reply-form-${newPost.id}" style="display: none;">
                                    <input type="text" class="form-input" placeholder="${getTranslation('your_name', lang)}">
                                    <textarea class="form-input" placeholder="${getTranslation('your_message', lang)}"></textarea>
                                    <button class="action-btn submit-reply-btn">${getTranslation('post_reply', lang)}</button>
                                </div>
                            </div>
                        ` + postList.innerHTML;
                        
                        document.getElementById('post-content').value = '';
                        document.getElementById('post-author').value = '';
                        
                        lucide.createIcons();
                        
                        const likeBtn = document.querySelector(`.like-btn[data-id="${newPost.id}"]`);
                        likeBtn.addEventListener('click', function() {
                            const postId = parseInt(this.dataset.id);
                            const likeCountSpan = this.querySelector('.like-count');
                            const currentLikes = parseInt(likeCountSpan.textContent);
                            const isLiked = userLikes.has(postId);
                            const icon = this.querySelector('i');

                            if (isLiked) {
                                userLikes.delete(postId);
                                likeCountSpan.textContent = currentLikes - 1;
                                this.classList.remove('liked');
                                icon.setAttribute('data-lucide', 'thumbs-up');
                            } else {
                                userLikes.add(postId);
                                likeCountSpan.textContent = currentLikes + 1;
                                this.classList.add('liked');
                                icon.setAttribute('data-lucide', 'heart');
                            }
                            lucide.createIcons();
                        });
                        
                        const replyBtn = document.querySelector(`.reply-btn[data-id="${newPost.id}"]`);
                        replyBtn.addEventListener('click', function() {
                            const replyForm = document.getElementById(`reply-form-${newPost.id}`);
                            replyForm.style.display = replyForm.style.display === 'none' ? 'block' : 'none';
                        });
                        
                        const submitReplyBtn = document.querySelector(`#reply-form-${newPost.id} .submit-reply-btn`);
                        submitReplyBtn.addEventListener('click', function() {
                            const authorInput = this.parentElement.querySelector('input');
                            const contentInput = this.parentElement.querySelector('textarea');
                            
                            if (contentInput.value) {
                                const author = authorInput.value || 'Anonymous';
                                const replyHTML = `
                                    <div class="reply">
                                        <div class="post-author">${author}</div>
                                        <div class="post-content">${contentInput.value}</div>
                                        <div class="post-actions">
                                            <button class="post-action-btn like-btn">
                                                <i data-lucide="thumbs-up"></i> <span class="like-count">0</span>
                                            </button>
                                        </div>
                                    </div>
                                `;
                                
                                const repliesContainer = this.parentElement.previousElementSibling;
                                if (repliesContainer && repliesContainer.classList.contains('replies')) {
                                    repliesContainer.innerHTML += replyHTML;
                                } else {
                                    this.closest('.post').insertAdjacentHTML('beforeend', `<div class="replies">${replyHTML}</div>`);
                                }
                                
                                contentInput.value = '';
                                authorInput.value = '';
                                this.parentElement.style.display = 'none';
                                
                                lucide.createIcons();
                            }
                        });
                    }
                });
                updatePosts();
                break;
            case 'schemes':
                DOM.moduleBody.querySelectorAll('.list-item').forEach(item => item.addEventListener('click', e => {
                    const scheme = db.schemes[e.target.dataset.scheme][lang] || db.schemes[e.target.dataset.scheme]['en'];
                    document.getElementById('scheme-details').innerHTML = `<h3>${scheme.title}</h3><p>${scheme.description}</p><p><strong>${getTranslation('scheme_eligibility', lang)}:</strong> ${scheme.eligibility}</p><a href="${scheme.link}" target="_blank" class="action-btn">${getTranslation('apply_now', lang)}</a>`;
                }));
                break;
        }
    }
    
    function hideModule() {
        DOM.moduleView.style.display = 'none';
        DOM.moduleBody.innerHTML = '';
    }

    // API Integration Functions
    async function fetchWeatherData() {
        try {
            const weatherContent = document.getElementById('weather-content');
            const loadingIndicator = document.getElementById('weather-loading');
            const errorDisplay = document.getElementById('weather-error');
            
            // Show loading, hide any previous error
            if (loadingIndicator) loadingIndicator.style.display = 'flex';
            if (errorDisplay) errorDisplay.style.display = 'none';
            if (weatherContent) {
                weatherContent.innerHTML = '';
            }

            // Prepare API parameters
            const params = new URLSearchParams();
            if (currentLat && currentLon) {
                params.append('lat', currentLat);
                params.append('lon', currentLon);
            } else if (currentLocation) {
                params.append('location', currentLocation);
            } else {
                throw new Error('No location available');
            }
            params.append('units', currentUnit);

            // Fetch weather data from our backend
            const response = await fetch(`http://localhost:3001/api/weather?${params}`);
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `API error: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Hide loading indicator
            if (loadingIndicator) loadingIndicator.style.display = 'none';
            
            // Process forecast data to get daily values
            const dailyForecast = processForecastData(data.forecast);
            
            // Update weather content with real data
            if (weatherContent) {
                const weatherIconUrl = `https://openweathermap.org/img/wn/${data.current.weather[0].icon}@2x.png`;
                
                // Format sunrise and sunset times
                const sunriseTime = new Date(data.current.sys.sunrise * 1000).toLocaleTimeString();
                const sunsetTime = new Date(data.current.sys.sunset * 1000).toLocaleTimeString();
                const visibilityKm = (data.current.visibility / 1000).toFixed(1);
                
                weatherContent.innerHTML = `
                    <div class="unit-toggle">
                        <button class="unit-btn ${currentUnit === 'metric' ? 'active' : ''}" data-unit="metric">°C, m/s</button>
                        <button class="unit-btn ${currentUnit === 'imperial' ? 'active' : ''}" data-unit="imperial">°F, mph</button>
                    </div>
                    <div class="current-weather">
                        <h3>${getTranslation('weather_title', currentLang)} - ${data.location}</h3>
                        <div class="weather-main">
                            <div class="weather-icon">
                                <img src="${weatherIconUrl}" alt="${data.current.weather[0].description}">
                            </div>
                            <div class="weather-temp">${Math.round(data.current.main.temp)}°${currentUnit === 'metric' ? 'C' : 'F'}</div>
                            <div class="weather-condition">${data.current.weather[0].description}</div>
                        </div>
                        <div class="weather-details">
                            <div class="weather-detail">
                                <i data-lucide="droplets"></i>
                                <span>${data.current.main.humidity}%</span>
                                <label>${getTranslation('details_humidity', currentLang)}</label>
                            </div>
                            <div class="weather-detail">
                                <i data-lucide="wind"></i>
                                <span>${data.current.wind.speed} ${currentUnit === 'metric' ? 'm/s' : 'mph'}</span>
                                <label>${getTranslation('details_wind', currentLang)}</label>
                            </div>
                            <div class="weather-detail">
                                <i data-lucide="compass"></i>
                                <span>${data.current.wind.deg}°</span>
                                <label>${getTranslation('details_wind_direction', currentLang)}</label>
                            </div>
                            <div class="weather-detail">
                                <i data-lucide="sunrise"></i>
                                <span>${sunriseTime}</span>
                                <label>${getTranslation('details_sunrise', currentLang)}</label>
                            </div>
                            <div class="weather-detail">
                                <i data-lucide="sunset"></i>
                                <span>${sunsetTime}</span>
                                <label>${getTranslation('details_sunset', currentLang)}</label>
                            </div>
                            <div class="weather-detail">
                                <i data-lucide="eye"></i>
                                <span>${visibilityKm} km</span>
                                <label>${getTranslation('details_visibility', currentLang)}</label>
                            </div>
                        </div>
                    </div>
                    <div class="weather-forecast">
                        <h4>5-Day Forecast</h4>
                        <div class="forecast-container">
                            ${dailyForecast.map(day => {
                                const iconUrl = `https://openweathermap.org/img/wn/${day.icon}@2x.png`;
                                return `
                                    <div class="forecast-day">
                                        <div class="forecast-date">${new Date(day.date).toLocaleDateString(currentLang, { weekday: 'short' })}</div>
                                        <div class="forecast-icon"><img src="${iconUrl}" alt="${day.description}"></div>
                                        <div class="forecast-temp">${Math.round(day.temp)}°${currentUnit === 'metric' ? 'C' : 'F'}</div>
                                        <div class="forecast-condition">${day.description}</div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                    <div class="weather-alert">
                        <div class="alert-header">
                            <i data-lucide="alert-triangle"></i>
                            <strong>${getTranslation('weather_alerts', currentLang)}</strong>
                        </div>
                        <p>${getTranslation('no_alerts', currentLang)}</p>
                    </div>
                `;
                
                // Add event listeners to unit toggle buttons
                document.querySelectorAll('.unit-btn').forEach(btn => {
                    btn.addEventListener('click', function() {
                        document.querySelector('.unit-btn.active').classList.remove('active');
                        this.classList.add('active');
                        currentUnit = this.dataset.unit;
                        fetchWeatherData(); // Refetch with new units
                    });
                });
                
                // Refresh icons
                lucide.createIcons();
            }
        } catch (error) {
            // Hide loading, show error
            const loadingIndicator = document.getElementById('weather-loading');
            const errorDisplay = document.getElementById('weather-error');
            
            if (loadingIndicator) loadingIndicator.style.display = 'none';
            if (errorDisplay) {
                let errorMessage = getTranslation('api_error', currentLang);
                
                if (error.message.includes('401')) {
                    errorMessage = 'Authentication error. Please check your API key.';
                } else if (error.message.includes('429')) {
                    errorMessage = 'Too many requests. Please try again later.';
                } else if (error.message.includes('network')) {
                    errorMessage = 'Network error. Please check your connection.';
                } else {
                    errorMessage += `: ${error.message}`;
                }
                
                errorDisplay.textContent = errorMessage;
                errorDisplay.style.display = 'block';
            }
            
            const weatherContent = document.getElementById('weather-content');
            if (weatherContent) {
                weatherContent.innerHTML = `<p class="api-error">${getTranslation('api_error', currentLang)}: ${error.message}</p>`;
            }
        }
    }

    // Helper function to process forecast data
    function processForecastData(forecastData) {
        // Group forecasts by day
        const dailyData = {};
        
        forecastData.list.forEach(item => {
            const date = new Date(item.dt * 1000);
            const day = date.toDateString();
            
            if (!dailyData[day]) {
                dailyData[day] = {
                    date: date,
                    temps: [],
                    icons: [],
                    descriptions: []
                };
            }
            
            dailyData[day].temps.push(item.main.temp);
            dailyData[day].icons.push(item.weather[0].icon);
            dailyData[day].descriptions.push(item.weather[0].description);
        });
        
        // Convert to array and calculate daily values
        return Object.values(dailyData).map(day => {
            // Calculate average temperature
            const avgTemp = day.temps.reduce((sum, temp) => sum + temp, 0) / day.temps.length;
            
            // Find most frequent icon (simplified)
            const iconCounts = {};
            day.icons.forEach(icon => {
                iconCounts[icon] = (iconCounts[icon] || 0) + 1;
            });
            const mostFrequentIcon = Object.keys(iconCounts).reduce((a, b) => 
                iconCounts[a] > iconCounts[b] ? a : b
            );
            
            return {
                date: day.date,
                temp: avgTemp,
                icon: mostFrequentIcon,
                description: day.descriptions[0] // Use first description as representative
            };
        }).slice(0, 5); // Return next 5 days
    }

    async function fetchWeatherData() {
    try {
        const weatherContent = document.getElementById('weather-content');
        const loadingIndicator = document.getElementById('weather-loading');
        const errorDisplay = document.getElementById('weather-error');
        
        // Show loading, hide any previous error
        if (loadingIndicator) loadingIndicator.style.display = 'flex';
        if (errorDisplay) errorDisplay.style.display = 'none';
        if (weatherContent) {
            weatherContent.innerHTML = '';
        }

        // Prepare API parameters
        const params = new URLSearchParams();
        if (currentLat && currentLon) {
            params.append('lat', currentLat);
            params.append('lon', currentLon);
        } else if (currentLocation) {
            params.append('location', currentLocation);
        } else {
            throw new Error('No location available');
        }
        params.append('units', currentUnit);

        // Fetch weather data from our backend
        const response = await fetch(`http://localhost:3001/api/weather?${params}`);
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `API error: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Hide loading indicator
        if (loadingIndicator) loadingIndicator.style.display = 'none';
        
        // Process forecast data to get daily values
        const dailyForecast = processForecastData(data.forecast);
        
        // Update weather content with real data
        if (weatherContent) {
            const weatherIconUrl = `https://openweathermap.org/img/wn/${data.current.weather[0].icon}@2x.png`;
            
            // Format sunrise and sunset times
            const sunriseTime = new Date(data.current.sys.sunrise * 1000).toLocaleTimeString();
            const sunsetTime = new Date(data.current.sys.sunset * 1000).toLocaleTimeString();
            const visibilityKm = (data.current.visibility / 1000).toFixed(1);
            
            weatherContent.innerHTML = `
                <div class="unit-toggle">
                    <button class="unit-btn ${currentUnit === 'metric' ? 'active' : ''}" data-unit="metric">°C, m/s</button>
                    <button class="unit-btn ${currentUnit === 'imperial' ? 'active' : ''}" data-unit="imperial">°F, mph</button>
                </div>
                <div class="current-weather">
                    <h3>${getTranslation('weather_title', currentLang)} - ${data.location}</h3>
                    <div class="weather-main">
                        <div class="weather-icon">
                            <img src="${weatherIconUrl}" alt="${data.current.weather[0].description}">
                        </div>
                        <div class="weather-temp">${Math.round(data.current.main.temp)}°${currentUnit === 'metric' ? 'C' : 'F'}</div>
                        <div class="weather-condition">${data.current.weather[0].description}</div>
                    </div>
                    <div class="weather-details">
                        <div class="weather-detail">
                            <i data-lucide="droplets"></i>
                            <span>${data.current.main.humidity}%</span>
                            <label>${getTranslation('details_humidity', currentLang)}</label>
                        </div>
                        <div class="weather-detail">
                            <i data-lucide="wind"></i>
                            <span>${data.current.wind.speed} ${currentUnit === 'metric' ? 'm/s' : 'mph'}</span>
                            <label>${getTranslation('details_wind', currentLang)}</label>
                        </div>
                        <div class="weather-detail">
                            <i data-lucide="compass"></i>
                            <span>${data.current.wind.deg}°</span>
                            <label>${getTranslation('details_wind_direction', currentLang)}</label>
                        </div>
                        <div class="weather-detail">
                            <i data-lucide="sunrise"></i>
                            <span>${sunriseTime}</span>
                            <label>${getTranslation('details_sunrise', currentLang)}</label>
                        </div>
                        <div class="weather-detail">
                            <i data-lucide="sunset"></i>
                            <span>${sunsetTime}</span>
                            <label>${getTranslation('details_sunset', currentLang)}</label>
                        </div>
                        <div class="weather-detail">
                            <i data-lucide="eye"></i>
                            <span>${visibilityKm} km</span>
                            <label>${getTranslation('details_visibility', currentLang)}</label>
                        </div>
                    </div>
                </div>
                <div class="weather-forecast">
                    <h4>5-Day Forecast</h4>
                    <div class="forecast-container">
                        ${dailyForecast.map(day => {
                            const iconUrl = `https://openweathermap.org/img/wn/${day.icon}@2x.png`;
                            return `
                                <div class="forecast-day">
                                    <div class="forecast-date">${new Date(day.date).toLocaleDateString(currentLang, { weekday: 'short' })}</div>
                                    <div class="forecast-icon"><img src="${iconUrl}" alt="${day.description}"></div>
                                    <div class="forecast-temp">${Math.round(day.temp)}°${currentUnit === 'metric' ? 'C' : 'F'}</div>
                                    <div class="forecast-condition">${day.description}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                <div class="weather-alert">
                    <div class="alert-header">
                        <i data-lucide="alert-triangle"></i>
                        <strong>${getTranslation('weather_alerts', currentLang)}</strong>
                    </div>
                    <p>${getTranslation('no_alerts', currentLang)}</p>
                </div>
            `;
            
            // Add event listeners to unit toggle buttons
            document.querySelectorAll('.unit-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelector('.unit-btn.active').classList.remove('active');
                    this.classList.add('active');
                    currentUnit = this.dataset.unit;
                    fetchWeatherData(); // Refetch with new units
                });
            });
            
            // Refresh icons
            lucide.createIcons();
        }
    } catch (error) {
        // Hide loading, show error
        const loadingIndicator = document.getElementById('weather-loading');
        const errorDisplay = document.getElementById('weather-error');
        
        if (loadingIndicator) loadingIndicator.style.display = 'none';
        if (errorDisplay) {
            let errorMessage = getTranslation('api_error', currentLang);
            
            if (error.message.includes('401')) {
                errorMessage = 'Authentication error. Please check your API key.';
            } else if (error.message.includes('429')) {
                errorMessage = 'Too many requests. Please try again later.';
            } else if (error.message.includes('network')) {
                errorMessage = 'Network error. Please check your connection.';
            } else {
                errorMessage += `: ${error.message}`;
            }
            
            errorDisplay.textContent = errorMessage;
            errorDisplay.style.display = 'block';
        }
        
        const weatherContent = document.getElementById('weather-content');
        if (weatherContent) {
            weatherContent.innerHTML = `<p class="api-error">${getTranslation('api_error', currentLang)}: ${error.message}</p>`;
        }
    }
}

// Add this helper function to process forecast data
function processForecastData(forecastData) {
    // Group forecasts by day
    const dailyData = {};
    
    forecastData.list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const day = date.toDateString();
        
        if (!dailyData[day]) {
            dailyData[day] = {
                date: date,
                temps: [],
                icons: [],
                descriptions: []
            };
        }
        
        dailyData[day].temps.push(item.main.temp);
        dailyData[day].icons.push(item.weather[0].icon);
        dailyData[day].descriptions.push(item.weather[0].description);
    });
    
    // Convert to array and calculate daily values
    return Object.values(dailyData).map(day => {
        // Calculate average temperature
        const avgTemp = day.temps.reduce((sum, temp) => sum + temp, 0) / day.temps.length;
        
        // Find most frequent icon (simplified)
        const iconCounts = {};
        day.icons.forEach(icon => {
            iconCounts[icon] = (iconCounts[icon] || 0) + 1;
        });
        const mostFrequentIcon = Object.keys(iconCounts).reduce((a, b) => 
            iconCounts[a] > iconCounts[b] ? a : b
        );
        
        return {
            date: day.date,
            temp: avgTemp,
            icon: mostFrequentIcon,
            description: day.descriptions[0] // Use first description as representative
        };
    }).slice(0, 5); // Return next 5 days
}

    async function initGeolocation() {
    const success = async (position) => {
        const { latitude, longitude } = position.coords;
        // Store coordinates for weather API
        currentLat = latitude;
        currentLon = longitude;
        
        try {
            // Using a free, open reverse geocoding API
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=en`);
            const data = await response.json();
            const city = data.address.city || data.address.town || data.address.village || data.address.state_district;
            const state = data.address.state;
            currentLocation = (city && state) ? `${city}, ${state}` : `Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`;
            DOM.locationText.innerText = currentLocation;
            
            // Hide manual location input if visible
            if(DOM.locationManual) DOM.locationManual.style.display = 'none';
            if(DOM.editLocationBtn) DOM.editLocationBtn.style.display = 'inline-block';
        } catch (e) { 
            currentLocation = `Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`;
            DOM.locationText.innerText = currentLocation;
            if(DOM.locationManual) DOM.locationManual.style.display = 'none';
            if(DOM.editLocationBtn) DOM.editLocationBtn.style.display = 'inline-block';
        }
    };
    
    const error = () => { 
        DOM.locationText.innerText = getTranslation('location_unavailable', currentLang);
        if(DOM.editLocationBtn) DOM.editLocationBtn.style.display = 'inline-block';
        
        // Check if we have a saved manual location
        const savedLocation = localStorage.getItem('manualLocation');
        if (savedLocation) {
            currentLocation = savedLocation;
            DOM.locationText.innerText = currentLocation;
        }
    };
    
    navigator.geolocation ? navigator.geolocation.getCurrentPosition(success, error) : error();
}

    // Manual location functions
    function setupManualLocation() {
        if (DOM.editLocationBtn) {
            DOM.editLocationBtn.addEventListener('click', () => {
                DOM.locationManual.style.display = 'flex';
                DOM.locationText.style.display = 'none';
            });
        }
        
        if (DOM.submitManualLocation) {
            DOM.submitManualLocation.addEventListener('click', () => {
                const manualLocation = DOM.manualLocationInput.value;
                if (manualLocation) {
                    currentLocation = manualLocation;
                    DOM.locationText.innerText = currentLocation;
                    DOM.locationManual.style.display = 'none';
                    DOM.locationText.style.display = 'inline';
                    localStorage.setItem('manualLocation', manualLocation);
                }
            });
        }
    }

    // --- EVENT LISTENERS ---
    DOM.languageSelect.addEventListener('change', (e) => updateLanguage(e.target.value));
    
    document.querySelectorAll('.dashboard-card').forEach(card => {
        card.addEventListener('click', () => renderModule(card.dataset.module));
    });
    DOM.closeModuleBtn.addEventListener('click', hideModule);
    // Hide module on escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && DOM.moduleView.style.display === 'flex') {
            hideModule();
        }
    });

    // --- INITIALIZATION ---
    updateLanguage(DOM.languageSelect.value);
    initGeolocation();
    setupManualLocation();
    lucide.createIcons();
});