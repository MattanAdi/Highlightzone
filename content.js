// HighlightZone - Content Script
// Built to help with timezone detection from phone numbers

// Area code to timezone mapping - manually compiled from various sources
const AREA_CODE_TIMEZONES = {
  // US Area Codes - took forever to map these all out
  '201': 'America/New_York', '202': 'America/New_York', '203': 'America/New_York', '205': 'America/Chicago',
  '206': 'America/Los_Angeles', '207': 'America/New_York', '208': 'America/Denver', '209': 'America/Los_Angeles',
  '210': 'America/Chicago', '212': 'America/New_York', '213': 'America/Los_Angeles', '214': 'America/Chicago',
  '215': 'America/New_York', '216': 'America/New_York', '217': 'America/Chicago', '218': 'America/Chicago',
  '219': 'America/Chicago', '224': 'America/Chicago', '225': 'America/Chicago', '228': 'America/Chicago',
  '229': 'America/New_York', '231': 'America/New_York', '234': 'America/New_York', '239': 'America/New_York',
  '240': 'America/New_York', '248': 'America/New_York', '251': 'America/Chicago', '252': 'America/New_York',
  '253': 'America/Los_Angeles', '254': 'America/Chicago', '256': 'America/Chicago', '260': 'America/New_York',
  '262': 'America/Chicago', '267': 'America/New_York', '269': 'America/New_York', '270': 'America/Chicago',
  '276': 'America/New_York', '281': 'America/Chicago', '301': 'America/New_York', '302': 'America/New_York',
  '303': 'America/Denver', '304': 'America/New_York', '305': 'America/New_York', '307': 'America/Denver',
  '308': 'America/Chicago', '309': 'America/Chicago', '310': 'America/Los_Angeles', '312': 'America/Chicago',
  '313': 'America/New_York', '314': 'America/Chicago', '315': 'America/New_York', '316': 'America/Chicago',
  '317': 'America/New_York', '318': 'America/Chicago', '319': 'America/Chicago', '320': 'America/Chicago',
  '321': 'America/New_York', '323': 'America/Los_Angeles', '325': 'America/Chicago', '330': 'America/New_York',
  '331': 'America/Chicago', '334': 'America/Chicago', '336': 'America/New_York', '337': 'America/Chicago',
  '339': 'America/New_York', '347': 'America/New_York', '351': 'America/New_York', '352': 'America/New_York',
  '360': 'America/Los_Angeles', '361': 'America/Chicago', '386': 'America/New_York', '401': 'America/New_York',
  '402': 'America/Chicago', '404': 'America/New_York', '405': 'America/Chicago', '406': 'America/Denver',
  '407': 'America/New_York', '408': 'America/Los_Angeles', '409': 'America/Chicago', '410': 'America/New_York',
  '412': 'America/New_York', '413': 'America/New_York', '414': 'America/Chicago', '415': 'America/Los_Angeles',
  '417': 'America/Chicago', '419': 'America/New_York', '423': 'America/New_York', '424': 'America/Los_Angeles',
  '425': 'America/Los_Angeles', '430': 'America/Chicago', '432': 'America/Chicago', '434': 'America/New_York',
  '435': 'America/Denver', '440': 'America/New_York', '442': 'America/Los_Angeles', '443': 'America/New_York',
  '445': 'America/New_York', '447': 'America/Chicago', '458': 'America/Los_Angeles', '463': 'America/New_York',
  '464': 'America/Chicago', '469': 'America/Chicago', '470': 'America/New_York', '475': 'America/New_York',
  '478': 'America/New_York', '479': 'America/Chicago', '480': 'America/Phoenix', '484': 'America/New_York',
  '501': 'America/Chicago', '502': 'America/New_York', '503': 'America/Los_Angeles', '504': 'America/Chicago',
  '505': 'America/Denver', '507': 'America/Chicago', '508': 'America/New_York', '509': 'America/Los_Angeles',
  '510': 'America/Los_Angeles', '512': 'America/Chicago', '513': 'America/New_York', '515': 'America/Chicago',
  '516': 'America/New_York', '517': 'America/New_York', '518': 'America/New_York', '520': 'America/Phoenix',
  '530': 'America/Los_Angeles', '531': 'America/Chicago', '534': 'America/Chicago', '539': 'America/Chicago',
  '540': 'America/New_York', '541': 'America/Los_Angeles', '551': 'America/New_York', '559': 'America/Los_Angeles',
  '561': 'America/New_York', '562': 'America/Los_Angeles', '563': 'America/Chicago', '564': 'America/Los_Angeles',
  '567': 'America/New_York', '570': 'America/New_York', '571': 'America/New_York', '573': 'America/Chicago',
  '574': 'America/New_York', '575': 'America/Denver', '580': 'America/Chicago', '585': 'America/New_York',
  '586': 'America/New_York', '601': 'America/Chicago', '602': 'America/Phoenix', '603': 'America/New_York',
  '605': 'America/Chicago', '606': 'America/New_York', '607': 'America/New_York', '608': 'America/Chicago',
  '609': 'America/New_York', '610': 'America/New_York', '612': 'America/Chicago', '614': 'America/New_York',
  '615': 'America/Chicago', '616': 'America/New_York', '617': 'America/New_York', '618': 'America/Chicago',
  '619': 'America/Los_Angeles', '620': 'America/Chicago', '623': 'America/Phoenix', '626': 'America/Los_Angeles',
  '628': 'America/Los_Angeles', '629': 'America/Chicago', '630': 'America/Chicago', '631': 'America/New_York',
  '636': 'America/Chicago', '641': 'America/Chicago', '646': 'America/New_York', '650': 'America/Los_Angeles',
  '651': 'America/Chicago', '657': 'America/Los_Angeles', '660': 'America/Chicago', '661': 'America/Los_Angeles',
  '662': 'America/Chicago', '667': 'America/New_York', '669': 'America/Los_Angeles', '678': 'America/New_York',
  '681': 'America/New_York', '682': 'America/Chicago', '701': 'America/Chicago', '702': 'America/Los_Angeles',
  '703': 'America/New_York', '704': 'America/New_York', '706': 'America/New_York', '707': 'America/Los_Angeles',
  '708': 'America/Chicago', '712': 'America/Chicago', '713': 'America/Chicago', '714': 'America/Los_Angeles',
  '715': 'America/Chicago', '716': 'America/New_York', '717': 'America/New_York', '718': 'America/New_York',
  '719': 'America/Denver', '720': 'America/Denver', '724': 'America/New_York', '725': 'America/Los_Angeles',
  '727': 'America/New_York', '731': 'America/Chicago', '732': 'America/New_York', '734': 'America/New_York',
  '737': 'America/Chicago', '740': 'America/New_York', '743': 'America/New_York', '747': 'America/Los_Angeles',
  '754': 'America/New_York', '757': 'America/New_York', '760': 'America/Los_Angeles', '762': 'America/New_York',
  '763': 'America/Chicago', '765': 'America/New_York', '769': 'America/Chicago', '770': 'America/New_York',
  '772': 'America/New_York', '773': 'America/Chicago', '774': 'America/New_York', '775': 'America/Los_Angeles',
  '779': 'America/Chicago', '781': 'America/New_York', '785': 'America/Chicago', '786': 'America/New_York',
  '787': 'America/Puerto_Rico', '801': 'America/Denver', '802': 'America/New_York', '803': 'America/New_York',
  '804': 'America/New_York', '805': 'America/Los_Angeles', '806': 'America/Chicago', '808': 'Pacific/Honolulu',
  '810': 'America/New_York', '812': 'America/New_York', '813': 'America/New_York', '814': 'America/New_York',
  '815': 'America/Chicago', '816': 'America/Chicago', '817': 'America/Chicago', '818': 'America/Los_Angeles',
  '828': 'America/New_York', '830': 'America/Chicago', '831': 'America/Los_Angeles', '832': 'America/Chicago',
  '843': 'America/New_York', '845': 'America/New_York', '847': 'America/Chicago', '848': 'America/New_York',
  '850': 'America/Chicago', '856': 'America/New_York', '857': 'America/New_York', '858': 'America/Los_Angeles',
  '859': 'America/New_York', '860': 'America/New_York', '862': 'America/New_York', '863': 'America/New_York',
  '864': 'America/New_York', '865': 'America/New_York', '870': 'America/Chicago', '872': 'America/Chicago',
  '878': 'America/New_York', '901': 'America/Chicago', '903': 'America/Chicago', '904': 'America/New_York',
  '906': 'America/New_York', '907': 'America/Anchorage', '908': 'America/New_York', '909': 'America/Los_Angeles',
  '910': 'America/New_York', '912': 'America/New_York', '913': 'America/Chicago', '914': 'America/New_York',
  '915': 'America/Chicago', '916': 'America/Los_Angeles', '917': 'America/New_York', '918': 'America/Chicago',
  '919': 'America/New_York', '920': 'America/Chicago', '925': 'America/Los_Angeles', '928': 'America/Phoenix',
  '929': 'America/New_York', '930': 'America/New_York', '931': 'America/Chicago', '934': 'America/New_York',
  '936': 'America/Chicago', '937': 'America/New_York', '940': 'America/Chicago', '941': 'America/New_York',
  '947': 'America/New_York', '949': 'America/Los_Angeles', '951': 'America/Los_Angeles', '952': 'America/Chicago',
  '954': 'America/New_York', '956': 'America/Chicago', '959': 'America/New_York', '970': 'America/Denver',
  '971': 'America/Los_Angeles', '972': 'America/Chicago', '973': 'America/New_York', '978': 'America/New_York',
  '979': 'America/Chicago', '980': 'America/New_York', '984': 'America/New_York', '985': 'America/Chicago',
  '989': 'America/New_York',
  
  // Canadian Area Codes - had to look these up separately
  '204': 'America/Winnipeg', '226': 'America/Toronto', '236': 'America/Vancouver', '249': 'America/Toronto',
  '250': 'America/Vancouver', '263': 'America/Toronto', '289': 'America/Toronto', '306': 'America/Regina',
  '343': 'America/Toronto', '354': 'America/Toronto', '365': 'America/Toronto', '367': 'America/Montreal',
  '368': 'America/Toronto', '382': 'America/Toronto', '387': 'America/Winnipeg', '403': 'America/Edmonton',
  '416': 'America/Toronto', '418': 'America/Montreal', '428': 'America/Montreal', '431': 'America/Winnipeg',
  '437': 'America/Toronto', '438': 'America/Montreal', '450': 'America/Montreal', '468': 'America/Montreal',
  '474': 'America/Winnipeg', '506': 'America/Moncton', '514': 'America/Montreal', '519': 'America/Toronto',
  '548': 'America/Toronto', '579': 'America/Montreal', '581': 'America/Montreal', '584': 'America/Toronto',
  '587': 'America/Edmonton', '604': 'America/Vancouver', '613': 'America/Toronto', '639': 'America/Regina',
  '647': 'America/Toronto', '672': 'America/Vancouver', '683': 'America/Toronto', '705': 'America/Toronto',
  '709': 'America/St_Johns', '742': 'America/Toronto', '753': 'America/Toronto', '778': 'America/Vancouver',
  '780': 'America/Edmonton', '782': 'America/Halifax', '807': 'America/Toronto', '819': 'America/Montreal',
  '825': 'America/Edmonton', '867': 'America/Whitehorse', '873': 'America/Montreal', '879': 'America/Montreal',
  '902': 'America/Halifax', '905': 'America/Toronto'
};

// Regex patterns for phone number detection
// Had to tweak these a few times to get them right
const PHONE_PATTERNS = [
  // Handles international format: +1XXXXXXXXXX (11 digits with +1 prefix)
  /\+\s?1([2-9]\d{2})(\d{3})(\d{4})/g,
  // Handles international format: +1-XXX-XXX-XXXX or 1-XXX-XXX-XXXX
  /\+?1[-.\s]?([2-9]\d{2})[-.\s]?([2-9]\d{2})[-.\s]?(\d{4})/g,
  // Handles most common US/Canadian formats
  /\(?([2-9]\d{2})\)?[-.\s]?([2-9]\d{2})[-.\s]?(\d{4})/g
];

// Human-readable timezone names
const TIMEZONE_NAMES = {
  'America/New_York': 'Eastern Time (ET)',
  'America/Chicago': 'Central Time (CT)',
  'America/Denver': 'Mountain Time (MT)',
  'America/Los_Angeles': 'Pacific Time (PT)',
  'America/Phoenix': 'Mountain Time (MT)',
  'America/Anchorage': 'Alaska Time (AKT)',
  'Pacific/Honolulu': 'Hawaii Time (HST)',
  'America/Puerto_Rico': 'Atlantic Time (AST)',
  'America/Toronto': 'Eastern Time (ET)',
  'America/Montreal': 'Eastern Time (ET)',
  'America/Winnipeg': 'Central Time (CT)',
  'America/Regina': 'Central Time (CT)',
  'America/Edmonton': 'Mountain Time (MT)',
  'America/Vancouver': 'Pacific Time (PT)',
  'America/Halifax': 'Atlantic Time (AST)',
  'America/St_Johns': 'Newfoundland Time (NST)',
  'America/Moncton': 'Atlantic Time (AST)',
  'America/Whitehorse': 'Pacific Time (PT)'
};

// Area code to location mapping (US States and Canadian Provinces/Cities)
const AREA_CODE_LOCATIONS = {
  // US States
  '201': 'New Jersey', '202': 'District of Columbia', '203': 'Connecticut', '205': 'Alabama',
  '206': 'Washington', '207': 'Maine', '208': 'Idaho', '209': 'California',
  '210': 'Texas', '212': 'New York', '213': 'California', '214': 'Texas',
  '215': 'Pennsylvania', '216': 'Ohio', '217': 'Illinois', '218': 'Minnesota',
  '219': 'Indiana', '224': 'Illinois', '225': 'Louisiana', '228': 'Mississippi',
  '229': 'Georgia', '231': 'Michigan', '234': 'Ohio', '239': 'Florida',
  '240': 'Maryland', '248': 'Michigan', '251': 'Alabama', '252': 'North Carolina',
  '253': 'Washington', '254': 'Texas', '256': 'Alabama', '260': 'Indiana',
  '262': 'Wisconsin', '267': 'Pennsylvania', '269': 'Michigan', '270': 'Kentucky',
  '276': 'Virginia', '281': 'Texas', '301': 'Maryland', '302': 'Delaware',
  '303': 'Colorado', '304': 'West Virginia', '305': 'Florida', '307': 'Wyoming',
  '308': 'Nebraska', '309': 'Illinois', '310': 'California', '312': 'Illinois',
  '313': 'Michigan', '314': 'Missouri', '315': 'New York', '316': 'Kansas',
  '317': 'Indiana', '318': 'Louisiana', '319': 'Iowa', '320': 'Minnesota',
  '321': 'Florida', '323': 'California', '325': 'Texas', '330': 'Ohio',
  '331': 'Illinois', '334': 'Alabama', '336': 'North Carolina', '337': 'Louisiana',
  '339': 'Massachusetts', '347': 'New York', '351': 'Massachusetts', '352': 'Florida',
  '360': 'Washington', '361': 'Texas', '386': 'Florida', '401': 'Rhode Island',
  '402': 'Nebraska', '404': 'Georgia', '405': 'Oklahoma', '406': 'Montana',
  '407': 'Florida', '408': 'California', '409': 'Texas', '410': 'Maryland',
  '412': 'Pennsylvania', '413': 'Massachusetts', '414': 'Wisconsin', '415': 'California',
  '417': 'Missouri', '419': 'Ohio', '423': 'Tennessee', '424': 'California',
  '425': 'Washington', '430': 'Texas', '432': 'Texas', '434': 'Virginia',
  '435': 'Utah', '440': 'Ohio', '442': 'California', '443': 'Maryland',
  '445': 'Pennsylvania', '447': 'Illinois', '458': 'Oregon', '463': 'Indiana',
  '464': 'Illinois', '469': 'Texas', '470': 'Georgia', '475': 'Connecticut',
  '478': 'Georgia', '479': 'Arkansas', '480': 'Arizona', '484': 'Pennsylvania',
  '501': 'Arkansas', '502': 'Kentucky', '503': 'Oregon', '504': 'Louisiana',
  '505': 'New Mexico', '507': 'Minnesota', '508': 'Massachusetts', '509': 'Washington',
  '510': 'California', '512': 'Texas', '513': 'Ohio', '515': 'Iowa',
  '516': 'New York', '517': 'Michigan', '518': 'New York', '520': 'Arizona',
  '530': 'California', '531': 'Nebraska', '534': 'Wisconsin', '539': 'Oklahoma',
  '540': 'Virginia', '541': 'Oregon', '551': 'New Jersey', '559': 'California',
  '561': 'Florida', '562': 'California', '563': 'Iowa', '564': 'Washington',
  '567': 'Ohio', '570': 'Pennsylvania', '571': 'Virginia', '573': 'Missouri',
  '574': 'Indiana', '575': 'New Mexico', '580': 'Oklahoma', '585': 'New York',
  '586': 'Michigan', '601': 'Mississippi', '602': 'Arizona', '603': 'New Hampshire',
  '605': 'South Dakota', '606': 'Kentucky', '607': 'New York', '608': 'Wisconsin',
  '609': 'New Jersey', '610': 'Pennsylvania', '612': 'Minnesota', '614': 'Ohio',
  '615': 'Tennessee', '616': 'Michigan', '617': 'Massachusetts', '618': 'Illinois',
  '619': 'California', '620': 'Kansas', '623': 'Arizona', '626': 'California',
  '628': 'California', '629': 'Tennessee', '630': 'Illinois', '631': 'New York',
  '636': 'Missouri', '641': 'Iowa', '646': 'New York', '650': 'California',
  '651': 'Minnesota', '657': 'California', '660': 'Missouri', '661': 'California',
  '662': 'Mississippi', '667': 'Maryland', '669': 'California', '678': 'Georgia',
  '681': 'West Virginia', '682': 'Texas', '701': 'North Dakota', '702': 'Nevada',
  '703': 'Virginia', '704': 'North Carolina', '706': 'Georgia', '707': 'California',
  '708': 'Illinois', '712': 'Iowa', '713': 'Texas', '714': 'California',
  '715': 'Wisconsin', '716': 'New York', '717': 'Pennsylvania', '718': 'New York',
  '719': 'Colorado', '720': 'Colorado', '724': 'Pennsylvania', '725': 'Nevada',
  '727': 'Florida', '731': 'Tennessee', '732': 'New Jersey', '734': 'Michigan',
  '737': 'Texas', '740': 'Ohio', '743': 'North Carolina', '747': 'California',
  '754': 'Florida', '757': 'Virginia', '760': 'California', '762': 'Georgia',
  '763': 'Minnesota', '765': 'Indiana', '769': 'Mississippi', '770': 'Georgia',
  '772': 'Florida', '773': 'Illinois', '774': 'Massachusetts', '775': 'Nevada',
  '779': 'Illinois', '781': 'Massachusetts', '785': 'Kansas', '786': 'Florida',
  '787': 'Puerto Rico', '801': 'Utah', '802': 'Vermont', '803': 'South Carolina',
  '804': 'Virginia', '805': 'California', '806': 'Texas', '808': 'Hawaii',
  '810': 'Michigan', '812': 'Indiana', '813': 'Florida', '814': 'Pennsylvania',
  '815': 'Illinois', '816': 'Missouri', '817': 'Texas', '818': 'California',
  '828': 'North Carolina', '830': 'Texas', '831': 'California', '832': 'Texas',
  '843': 'South Carolina', '845': 'New York', '847': 'Illinois', '848': 'New Jersey',
  '850': 'Florida', '856': 'New Jersey', '857': 'Massachusetts', '858': 'California',
  '859': 'Kentucky', '860': 'Connecticut', '862': 'New Jersey', '863': 'Florida',
  '864': 'South Carolina', '865': 'Tennessee', '870': 'Arkansas', '872': 'Illinois',
  '878': 'Pennsylvania', '901': 'Tennessee', '903': 'Texas', '904': 'Florida',
  '906': 'Michigan', '907': 'Alaska', '908': 'New Jersey', '909': 'California',
  '910': 'North Carolina', '912': 'Georgia', '913': 'Kansas', '914': 'New York',
  '915': 'Texas', '916': 'California', '917': 'New York', '918': 'Oklahoma',
  '919': 'North Carolina', '920': 'Wisconsin', '925': 'California', '928': 'Arizona',
  '929': 'New York', '930': 'Indiana', '931': 'Tennessee', '934': 'New York',
  '936': 'Texas', '937': 'Ohio', '940': 'Texas', '941': 'Florida',
  '947': 'Michigan', '949': 'California', '951': 'California', '952': 'Minnesota',
  '954': 'Florida', '956': 'Texas', '959': 'Connecticut', '970': 'Colorado',
  '971': 'Oregon', '972': 'Texas', '973': 'New Jersey', '978': 'Massachusetts',
  '979': 'Texas', '980': 'North Carolina', '984': 'North Carolina', '985': 'Louisiana',
  '989': 'Michigan',
  
  // Canadian Provinces/Cities
  '204': 'Manitoba', '226': 'Ontario', '236': 'British Columbia', '249': 'Ontario',
  '250': 'British Columbia', '263': 'Ontario', '289': 'Ontario', '306': 'Saskatchewan',
  '343': 'Ontario', '354': 'Ontario', '365': 'Ontario', '367': 'Quebec',
  '368': 'Ontario', '382': 'Ontario', '387': 'Manitoba', '403': 'Alberta',
  '416': 'Toronto, ON', '418': 'Quebec City, QC', '428': 'Quebec', '431': 'Manitoba',
  '437': 'Toronto, ON', '438': 'Montreal, QC', '450': 'Quebec', '468': 'Quebec',
  '474': 'Manitoba', '506': 'New Brunswick', '514': 'Montreal, QC', '519': 'Ontario',
  '548': 'Ontario', '579': 'Quebec', '581': 'Quebec', '584': 'Ontario',
  '587': 'Alberta', '604': 'Vancouver, BC', '613': 'Ottawa, ON', '639': 'Saskatchewan',
  '647': 'Toronto, ON', '672': 'British Columbia', '683': 'Ontario', '705': 'Ontario',
  '709': 'Newfoundland and Labrador', '742': 'Ontario', '753': 'Ontario', '778': 'British Columbia',
  '780': 'Alberta', '782': 'Nova Scotia', '807': 'Ontario', '819': 'Quebec',
  '825': 'Alberta', '867': 'Yukon', '873': 'Quebec', '879': 'Quebec',
  '902': 'Nova Scotia', '905': 'Ontario'
};

// Track selection state
let isSelecting = false;
let selectedText = '';

// Simple lookup function
function getTimezoneFromAreaCode(areaCode) {
  return AREA_CODE_TIMEZONES[areaCode] || null;
}

// Get location (state or province/city) from area code
function getLocationFromAreaCode(areaCode) {
  const location = AREA_CODE_LOCATIONS[areaCode];
  return location ? location : null;
}

// Determine if area code is Canadian (based on timezone mapping)
function getCountryFromAreaCode(areaCode) {
  const timezone = getTimezoneFromAreaCode(areaCode);
  if (!timezone) return null;
  
  // Canadian timezones contain city names like Toronto, Montreal, Vancouver, etc.
  const canadianTimezones = [
    'America/Toronto', 'America/Montreal', 'America/Vancouver', 'America/Winnipeg',
    'America/Regina', 'America/Edmonton', 'America/Halifax', 'America/St_Johns',
    'America/Moncton', 'America/Whitehorse'
  ];
  
  return canadianTimezones.includes(timezone) ? 'Canada' : 'USA';
}

// Get current time in a specific timezone
function getCurrentTimeInTimezone(timezone) {
  try {
    const now = new Date();
    return now.toLocaleTimeString('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  } catch (error) {
    // Fallback if timezone is invalid
    return 'Unknown';
  }
}

// Show the toast notification
function showTimezoneNotification(phoneNumber, timezone, time, location, country) {
  const timezoneName = TIMEZONE_NAMES[timezone] || timezone;
  let locationDisplay = location ? location : 'Location Unknown';
  
  // Add country to location display
  if (country && location) {
    locationDisplay = `${location}, ${country}`;
  } else if (country && !location) {
    locationDisplay = country;
  }
  
  // Create the notification element
  const notification = document.createElement('div');
  notification.className = 'timezone-toast';
  notification.innerHTML = `
    <div class="toast-content">
      <div class="toast-icon">📞</div>
      <div class="toast-text">
        <div class="toast-phone">${phoneNumber}</div>
        <div class="toast-location">${locationDisplay}</div>
        <div class="toast-timezone">${timezoneName} • ${time}</div>
      </div>
    </div>
  `;
  
  // Add to the page
  document.body.appendChild(notification);
  
  // Auto-dismiss after 3 seconds (seemed like a good timeout)
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }
  }, 3000);
  
  // Allow clicking to dismiss early
  notification.addEventListener('click', () => {
    if (notification.parentNode) {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }
  });
}

// Check if the selected text contains a phone number
function checkForPhoneNumber(text) {
  for (const pattern of PHONE_PATTERNS) {
    pattern.lastIndex = 0; // reset before each run so re-selection works
    // Use exec to get capture groups
    let match;
    while ((match = pattern.exec(text)) !== null) {
        // Check if this is the international format (+1 or 1-)
        if (match[0].match(/\+?1[-.\s]?/) || match[0].match(/^1[-.\s]/)) {
          // For international format, area code is in group 1
          const areaCode = match[1];
          if (areaCode && areaCode.match(/^[2-9]\d{2}$/)) {
            const timezone = getTimezoneFromAreaCode(areaCode);
            if (timezone) {
              const location = getLocationFromAreaCode(areaCode);
              const country = getCountryFromAreaCode(areaCode);
              const currentTime = getCurrentTimeInTimezone(timezone);
              showTimezoneNotification(match[0], timezone, currentTime, location, country);
              return true;
            }
          }
        } else {
          // For regular format, area code is in group 1
          const areaCode = match[1];
          if (areaCode && areaCode.match(/^[2-9]\d{2}$/)) {
            const timezone = getTimezoneFromAreaCode(areaCode);
            if (timezone) {
              const location = getLocationFromAreaCode(areaCode);
              const country = getCountryFromAreaCode(areaCode);
              const currentTime = getCurrentTimeInTimezone(timezone);
              showTimezoneNotification(match[0], timezone, currentTime, location, country);
              return true;
            }
          }
        }
    }
  }
  return false;
}

// Handle mouse events for text selection
document.addEventListener('mousedown', () => {
  isSelecting = true;
});

document.addEventListener('mouseup', () => {
  if (isSelecting) {
    setTimeout(() => {
      const selection = window.getSelection();
      const selectedText = selection.toString().trim();
      
      if (selectedText && selectedText.length > 0) {
        checkForPhoneNumber(selectedText);
      }
      
      isSelecting = false;
    }, 100); // Give it a moment to finish selecting
  }
});

// Handle touch events for mobile devices
document.addEventListener('touchend', () => {
  setTimeout(() => {
    const selection = window.getSelection();
    const selectedText = selection.toString().trim();
    
    if (selectedText && selectedText.length > 0) {
      checkForPhoneNumber(selectedText);
    }
  }, 100);
});

// That's it! Extension should be working now
