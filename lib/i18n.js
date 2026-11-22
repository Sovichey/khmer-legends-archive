// Lightweight EN/KM dictionary for the Khmer Living Archive.
// No i18n library — a plain object plus a small t() helper, per project
// conventions (JavaScript only, no new dependencies).
// Khmer is first-class content: these are real Khmer phrases, not transliterations.

export const DEFAULT_LANG = "en";
export const LANGS = ["en", "km"];
export const LANG_STORAGE_KEY = "archive.lang";

// Keys are added below (after the helpers) so large dicts stay readable.
export const TRANSLATIONS = {
  en: {},
  km: {},
};

// Returns the dictionary for a language, falling back to English.
export function getDict(lang) {
  return TRANSLATIONS[lang] ?? TRANSLATIONS[DEFAULT_LANG];
}

// Translates a key, substituting {{placeholder}} values from `params`.
export function t(dict, key, params) {
  let value = dict[key];
  if (value == null) return key;
  if (params) {
    for (const name of Object.keys(params)) {
      value = value.replace(new RegExp(`\\{\\{${name}\\}\\}`, "g"), String(params[name]));
    }
  }
  return value;
}

TRANSLATIONS.en["brand.subtitle"] = "Khmer living archive";
TRANSLATIONS.en["brand.nameKhmer"] = "បណ្ណសាររស់នៃនំខ្មែរ";
TRANSLATIONS.en["brand.nameEnglish"] = "The Khmer Rice Cake Living Archive";
TRANSLATIONS.en["eyebrow"] = "KHMER LIVING ARCHIVE";

TRANSLATIONS.en["nav.myEntries"] = "My entries";
TRANSLATIONS.en["nav.reviewQueue"] = "Review queue";
TRANSLATIONS.en["nav.addEntry"] = "Add entry";
TRANSLATIONS.en["nav.logOut"] = "Log out";
TRANSLATIONS.en["nav.logIn"] = "Log in";
TRANSLATIONS.en["nav.signUp"] = "Sign up";

TRANSLATIONS.en["home.heroTitle"] = "Every rice cake is a memory wrapped in leaf.";
TRANSLATIONS.en["home.explore"] = "Explore the collection";
TRANSLATIONS.en["home.addStory"] = "Add your story";
TRANSLATIONS.en["home.heroDescription"] =
  "A living archive of Khmer rice cakes, their ingredients, memories, and places where they are made and shared.";
TRANSLATIONS.en["home.heroImageAlt"] =
  "Khmer rice cakes wrapped in dark green banana leaves and tied with string";
TRANSLATIONS.en["home.calloutTie"] = "String tie";
TRANSLATIONS.en["home.calloutWrap"] = "Banana leaf wrap";
TRANSLATIONS.en["home.publishedStories"] = "published stories";
TRANSLATIONS.en["home.curator"] = "Curator";
TRANSLATIONS.en["home.source"] = "Source";
TRANSLATIONS.en["home.sourceValue"] =
  "Based on family oral history and hands-on experience making traditional Khmer rice cakes with parents, grandparents, and elders.";
TRANSLATIONS.en["home.place"] = "Place";
TRANSLATIONS.en["home.imageCaption"] = "Rice cakes wrapped in banana leaf, ready to share.";
TRANSLATIONS.en["collection.title"] = "Explore the collection";
TRANSLATIONS.en["collection.subtitle"] = "Search by cake name, story, contributor, or place.";
TRANSLATIONS.en["collection.placeholder"] = "Search by name, story, contributor, or place";
TRANSLATIONS.en["collection.loading"] = "Loading the archive…";
TRANSLATIONS.en["collection.error"] = "The archive could not be loaded right now.";
TRANSLATIONS.en["collection.count"] = "Entries in the archive: {{visible}} of {{total}}";
TRANSLATIONS.en["collection.noMatch"] =
  "No rice cakes match that search yet. Try another English or Khmer word, or clear the search.";
TRANSLATIONS.en["collection.empty"] = "No entries in the archive yet. Come back soon.";
TRANSLATIONS.en["footer.note"] =
  "Built in ICT 340 — Vibe Coding, American University of Phnom Penh, Fall 2026. Entries are added by contributors and stay owned by the account that wrote them.";

TRANSLATIONS.en["card.archiveEntry"] = "Archive entry";
TRANSLATIONS.en["card.category"] = "RICE CAKE STORY";
TRANSLATIONS.en["card.untitled"] = "Untitled rice cake";
TRANSLATIONS.en["card.placeNotRecorded"] = "Place not recorded";
TRANSLATIONS.en["card.contributor"] = "Contributor";
TRANSLATIONS.en["card.from"] = "From";

TRANSLATIONS.en["form.titleEn"] = "Title (English)";
TRANSLATIONS.en["form.titleEnPlaceholder"] = "Name of the rice cake";
TRANSLATIONS.en["form.titleKhmer"] = "Title (Khmer)";
TRANSLATIONS.en["form.description"] = "Description";
TRANSLATIONS.en["form.langHint"] = "(Khmer / English)";
TRANSLATIONS.en["form.descriptionPlaceholder"] =
  "A short overview of the rice cake (taste, texture, or when it is eaten) — 10 to 1000 characters.";
TRANSLATIONS.en["form.ingredientsPlaceholder"] = "What ingredients go into it? — up to 1000 characters.";
TRANSLATIONS.en["form.howItIsMadePlaceholder"] = "How is it made, step by step? — up to 3000 characters.";
TRANSLATIONS.en["form.meaningPlaceholder"] = "What does it mean to you? — up to 1500 characters.";
TRANSLATIONS.en["form.contributor"] = "Contributor name";
TRANSLATIONS.en["form.contributorPlaceholder"] = "How should your name appear?";
TRANSLATIONS.en["form.place"] = "Place";
TRANSLATIONS.en["form.optional"] = "(optional)";
TRANSLATIONS.en["form.selectPlace"] = "Select a province or city…";
TRANSLATIONS.en["form.photo"] = "Photo";
TRANSLATIONS.en["form.photoOptional"] = "Photo";
TRANSLATIONS.en["form.currentPhoto"] = "Current photo";
TRANSLATIONS.en["form.photoHintEdit"] =
  "Leave unchanged to keep the current photo, or pick a new JPG, PNG, or WebP (max 5 MB).";
TRANSLATIONS.en["form.photoRules"] = "JPG, PNG, or WebP — 5 MB max.";
TRANSLATIONS.en["form.photoReady"] = "ready to upload";
TRANSLATIONS.en["form.saveEntry"] = "Save entry";
TRANSLATIONS.en["form.saveChanges"] = "Save changes";
TRANSLATIONS.en["form.saving"] = "Saving…";
TRANSLATIONS.en["form.submitted"] =
  "Your entry has been submitted and is currently waiting for review.";
TRANSLATIONS.en["form.backToArchive"] = "Back to the archive";

TRANSLATIONS.en["auth.email"] = "Email";
TRANSLATIONS.en["auth.password"] = "Password";
TRANSLATIONS.en["auth.logIn"] = "Log in";
TRANSLATIONS.en["auth.signUp"] = "Sign up";
TRANSLATIONS.en["auth.wait"] = "Please wait…";
TRANSLATIONS.en["auth.invalid"] = "Invalid email or password";
TRANSLATIONS.en["auth.unable"] = "Unable to create account";
TRANSLATIONS.en["auth.created"] = "Account created. You can now log in.";
TRANSLATIONS.en["auth.reach"] =
  "Could not reach the account service. Check your connection and try again.";

TRANSLATIONS.en["login.title"] = "Log in";
TRANSLATIONS.en["login.description"] = "Return to your archive account.";
TRANSLATIONS.en["login.promptA"] = "Need an account?";
TRANSLATIONS.en["login.promptLink"] = "Sign up";
TRANSLATIONS.en["signup.title"] = "Sign up";
TRANSLATIONS.en["signup.description"] = "Create an account to join the archive.";
TRANSLATIONS.en["signup.promptA"] = "Already have an account?";
TRANSLATIONS.en["signup.promptLink"] = "Log in";

TRANSLATIONS.en["contribute.title"] = "Contribute an entry";
TRANSLATIONS.en["contribute.description"] =
  "Add a rice cake and its story to the archive. The entry is attached to your account; your name goes in the contributor field.";
TRANSLATIONS.en["contribute.loginFirst"] =
  "Only logged-in contributors can add entries to the archive.";
TRANSLATIONS.en["contribute.logInButton"] = "Log in to contribute";

TRANSLATIONS.en["myEntries.title"] = "My entries";
TRANSLATIONS.en["myEntries.description"] =
  "The entries you contributed, with their review status.";
TRANSLATIONS.en["myEntries.logIn"] = "Log in to see the entries you have contributed.";
TRANSLATIONS.en["myEntries.statusLabel"] = "Status";
TRANSLATIONS.en["myEntries.statusPending"] = "Pending";
TRANSLATIONS.en["myEntries.statusPublished"] = "Published";
TRANSLATIONS.en["myEntries.statusReturned"] = "Returned";
TRANSLATIONS.en["myEntries.statusUnknown"] = "Unknown";
TRANSLATIONS.en["myEntries.loadError"] = "Your entries could not be loaded right now.";
TRANSLATIONS.en["myEntries.emptyA"] = "You haven't contributed any entries yet.";
TRANSLATIONS.en["myEntries.addFirst"] = "Add your first entry";

TRANSLATIONS.en["review.title"] = "Review queue";
TRANSLATIONS.en["review.description"] =
  "Publish or return new contributions before they reach the archive.";
TRANSLATIONS.en["review.permission"] = "You do not have permission to access the review queue.";
TRANSLATIONS.en["review.noPending"] = "No pending entries in the queue.";
TRANSLATIONS.en["review.pending"] = "Pending";
TRANSLATIONS.en["review.place"] = "Place";
TRANSLATIONS.en["review.submitted"] = "Submitted";
TRANSLATIONS.en["review.notRecorded"] = "Not recorded";
TRANSLATIONS.en["review.publish"] = "Publish";
TRANSLATIONS.en["review.return"] = "Return";
TRANSLATIONS.en["review.failed"] = "Action failed. Please refresh and try again.";
TRANSLATIONS.en["review.untitled"] = "Untitled rice cake";

TRANSLATIONS.en["entry.notFoundTitle"] = "Entry not found";
TRANSLATIONS.en["entry.notFoundDesc"] =
  "This entry does not exist, or it could not be loaded right now.";
TRANSLATIONS.en["entry.backToArchive"] = "Back to the archive";
TRANSLATIONS.en["entry.breadcrumbArchive"] = "Archive";
TRANSLATIONS.en["entry.breadcrumbEntry"] = "Entry";
TRANSLATIONS.en["entry.imageCaption"] = "A living record of Khmer food, memory, and place.";
TRANSLATIONS.en["entry.eyebrow"] = "ARCHIVE ENTRY";
TRANSLATIONS.en["entry.contributor"] = "Contributor";
TRANSLATIONS.en["entry.from"] = "From";
TRANSLATIONS.en["entry.imageBadge"] = "Rice cake story";
TRANSLATIONS.en["entry.ingredients"] = "Ingredients";
TRANSLATIONS.en["entry.howItIsMade"] = "How it is made";
TRANSLATIONS.en["entry.meaning"] = "What it means to me";
TRANSLATIONS.en["entry.untitled"] = "Untitled rice cake";
TRANSLATIONS.en["entry.edit"] = "Edit";
TRANSLATIONS.en["entry.delete"] = "Delete";
TRANSLATIONS.en["entry.deleting"] = "Deleting…";
TRANSLATIONS.en["edit.title"] = "Edit entry";
TRANSLATIONS.en["edit.onlyOwner"] = "Only the entry's owner can edit it.";
TRANSLATIONS.en["edit.backToEntry"] = "Back to the entry";

TRANSLATIONS.km["brand.subtitle"] = "បណ្ណសាររស់នៃនំខ្មែរ";
TRANSLATIONS.km["brand.nameKhmer"] = "បណ្ណសាររស់នៃនំខ្មែរ";
TRANSLATIONS.km["brand.nameEnglish"] = "The Khmer Rice Cake Living Archive";
TRANSLATIONS.km["eyebrow"] = "បណ្ណសាររស់នៃនំខ្មែរ";

TRANSLATIONS.km["nav.myEntries"] = "អត្ថបទរបស់ខ្ញុំ";
TRANSLATIONS.km["nav.reviewQueue"] = "បញ្ជីរង់ចាំពិនិត្យ";
TRANSLATIONS.km["nav.addEntry"] = "បន្ថែមអត្ថបទ";
TRANSLATIONS.km["nav.logOut"] = "ចាកចេញ";
TRANSLATIONS.km["nav.logIn"] = "ចូល";
TRANSLATIONS.km["nav.signUp"] = "ចុះឈ្មោះ";

TRANSLATIONS.km["home.heroTitle"] = "នំនីមួយៗ គឺជាអនុស្សាវរីយ៍ដែលវេចខ្ចប់ក្នុងស្លឹកឈើ។";
TRANSLATIONS.km["home.heroDescription"] =
  "បណ្ណសាររស់រវើកអំពីនំខ្មែរ គ្រឿងផ្សំ អនុស្សាវរីយ៍ និងទីកន្លែងដែលគេធ្វើ និងចែករំលែកនំទាំងនេះ។";
TRANSLATIONS.km["home.heroImageAlt"] =
  "នំខ្មែរវេចខ្ចប់ដោយស្លឹកចេកពណ៌បៃតងចាស់ និងចងដោយខ្សែ";
TRANSLATIONS.km["home.calloutTie"] = "ចំណងខ្សែ";
TRANSLATIONS.km["home.calloutWrap"] = "សំបកស្លឹកចេក";
TRANSLATIONS.km["home.explore"] = "ស្វែងយល់ពីកម្រងនំ";
TRANSLATIONS.km["home.addStory"] = "ចែករំលែករឿងរ៉ាវរបស់អ្នក";
TRANSLATIONS.km["home.publishedStories"] = "រឿងរ៉ាវដែលបានផ្សព្វផ្សាយ";
TRANSLATIONS.km["home.curator"] = "អ្នករៀបចំបណ្ណសារ";
TRANSLATIONS.km["home.source"] = "ប្រភព";
TRANSLATIONS.km["home.sourceValue"] =
  "ផ្អែកលើប្រវត្តិនិទានតៗគ្នាក្នុងគ្រួសារ និងបទពិសោធន៍ធ្វើនំអង្ករប្រពៃណីខ្មែរដោយផ្ទាល់ដៃ ជាមួយឪពុកម្តាយ ជីដូនជីតា និងចាស់ព្រឹទ្ធាចារ្យ។";
TRANSLATIONS.km["home.place"] = "ទីកន្លែង";
TRANSLATIONS.km["home.imageCaption"] = "នំអង្កររុំស្លឹកចេក ត្រៀមចែករំលែក។";
TRANSLATIONS.km["collection.title"] = "ស្វែងយល់ពីកម្រងនំ";
TRANSLATIONS.km["collection.subtitle"] = "ស្វែងរកតាមឈ្មោះនំ រឿងរ៉ាវ អ្នកចូលរួមចំណែក ឬទីកន្លែង។";
TRANSLATIONS.km["collection.placeholder"] = "ស្វែងរកតាមឈ្មោះ រឿងរ៉ាវ អ្នកចូលរួមចំណែក ឬទីកន្លែង";
TRANSLATIONS.km["collection.loading"] = "កំពុងផ្ទុកបណ្ណសារ…";
TRANSLATIONS.km["collection.error"] = "ពេលនេះមិនអាចផ្ទុកបណ្ណសារបានទេ។";
TRANSLATIONS.km["collection.count"] = "អត្ថបទក្នុងបណ្ណសារ៖ {{visible}} ក្នុងចំណោម {{total}}";
TRANSLATIONS.km["collection.noMatch"] =
  "មិនទាន់មាននំអង្ករត្រូវនឹងការស្វែងរកនេះទេ។ សូមសាកល្បងពាក្យផ្សេងទៀត ឬសម្អាតការស្វែងរក។";
TRANSLATIONS.km["collection.empty"] = "មិនទាន់មានការចូលរួមក្នុងបណ្ណសារនៅឡើយទេ។ សូមត្រលប់មកវិញឆាប់ៗ។";
TRANSLATIONS.km["footer.note"] =
  "បង្កើតឡើងនៅ ICT 340 — Vibe Coding សាកលវិទ្យាល័យអាមេរិកនៅភ្នំពេញ ឆ្នាំសិក្សា ២០២៦។ ការចូលរួមត្រូវបានបន្ថែមដោយអ្នកចូលរួម ហើយនៅជាកម្មសិទ្ធិរបស់គណនីដែលបានបង្កើត។";

TRANSLATIONS.km["card.archiveEntry"] = "កំណត់ត្រាបណ្ណសារ";
TRANSLATIONS.km["card.category"] = "រឿងរ៉ាវអំពីនំខ្មែរ";
TRANSLATIONS.km["card.untitled"] = "នំអង្ករគ្មានឈ្មោះ";
TRANSLATIONS.km["card.placeNotRecorded"] = "មិនមានកំណត់ទីកន្លែង";
TRANSLATIONS.km["card.contributor"] = "អ្នកចូលរួមចំណែក";
TRANSLATIONS.km["card.from"] = "មកពី";

TRANSLATIONS.km["form.titleEn"] = "ចំណងជើង (ភាសាអង់គ្លេស)";
TRANSLATIONS.km["form.titleEnPlaceholder"] = "ឈ្មោះនំខ្មែរ";
TRANSLATIONS.km["form.titleKhmer"] = "ចំណងជើង (ភាសាខ្មែរ)";
TRANSLATIONS.km["form.description"] = "ការពិពណ៌នា";
TRANSLATIONS.km["form.langHint"] = "(ខ្មែរ / English)";
TRANSLATIONS.km["form.descriptionPlaceholder"] =
  "ការពិពណ៌នាសង្ខេបអំពីនំ (រសជាតិ វាយនភាព ឬឱកាសទទួលទាន) — ចាប់ពី ១០ ដល់ ១០០០ តួអក្សរ។";
TRANSLATIONS.km["form.ingredientsPlaceholder"] = "តើមានគ្រឿងផ្សំអ្វីខ្លះ? — រហូតដល់ ១០០០ តួអក្សរ។";
TRANSLATIONS.km["form.howItIsMadePlaceholder"] = "តើធ្វើដូចម្តេច ជំហានទៅជំហាន? — រហូតដល់ ៣០០០ តួអក្សរ។";
TRANSLATIONS.km["form.meaningPlaceholder"] = "តើវាមានអត្ថន័យយ៉ាងណាចំពោះអ្នក? — រហូតដល់ ១៥០០ តួអក្សរ។";
TRANSLATIONS.km["form.contributor"] = "ឈ្មោះអ្នកចូលរួមចំណែក";
TRANSLATIONS.km["form.contributorPlaceholder"] = "តើអ្នកចង់ឱ្យឈ្មោះរបស់អ្នកបង្ហាញបែបណា?";
TRANSLATIONS.km["form.place"] = "ទីកន្លែង";
TRANSLATIONS.km["form.optional"] = "(ជាជម្រើស)";
TRANSLATIONS.km["form.selectPlace"] = "ជ្រើសរើសរាជធានី ឬខេត្ត…";
TRANSLATIONS.km["form.photo"] = "រូបថត";
TRANSLATIONS.km["form.photoOptional"] = "រូបថត";
TRANSLATIONS.km["form.currentPhoto"] = "រូបថតបច្ចុប្បន្ន";
TRANSLATIONS.km["form.photoHintEdit"] =
  "ទុកចោលដដែលដើម្បីរក្សារូបថត ឬជ្រើសរើស JPG, PNG ឬ WebP ថ្មី (អតិបរមា ៥ មេកាបៃ)។";
TRANSLATIONS.km["form.photoRules"] = "ប្រើរូបភាព JPG, PNG ឬ WebP — អតិបរមា ៥ មេកាបៃ។";
TRANSLATIONS.km["form.photoReady"] = "ត្រៀមផ្ទុករួច";
TRANSLATIONS.km["form.saveEntry"] = "រក្សាទុកអត្ថបទ";
TRANSLATIONS.km["form.saveChanges"] = "រក្សាទុកការផ្លាស់ប្តូរ";
TRANSLATIONS.km["form.saving"] = "កំពុងរក្សាទុក…";
TRANSLATIONS.km["form.submitted"] =
  "ការចូលរួមរបស់អ្នកត្រូវបានដាក់ស្នើ ហើយកំពុងរង់ចាំការពិនិត្យ។";
TRANSLATIONS.km["form.backToArchive"] = "ត្រលប់ទៅបណ្ណសារ";

TRANSLATIONS.km["auth.email"] = "អ៊ីមែល";
TRANSLATIONS.km["auth.password"] = "ពាក្យសម្ងាត់";
TRANSLATIONS.km["auth.logIn"] = "ចូល";
TRANSLATIONS.km["auth.signUp"] = "ចុះឈ្មោះ";
TRANSLATIONS.km["auth.wait"] = "សូមរង់ចាំ…";
TRANSLATIONS.km["auth.invalid"] = "អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ";
TRANSLATIONS.km["auth.unable"] = "មិនអាចបង្កើតគណនីបានទេ";
TRANSLATIONS.km["auth.created"] = "គណនីត្រូវបានបង្កើត។ ឥឡូវអ្នកអាចចូលបាន។";
TRANSLATIONS.km["auth.reach"] =
  "មិនអាចទាក់ទងសេវាគណនីបានទេ។ សូមពិនិត្យការតភ្ជាប់របស់អ្នក ហើយព្យាយាមម្តងទៀត។";

TRANSLATIONS.km["login.title"] = "ចូល";
TRANSLATIONS.km["login.description"] = "ត្រលប់ទៅកាន់គណនីរបស់អ្នក។";
TRANSLATIONS.km["login.promptA"] = "ត្រូវការគណនីមែនទេ?";
TRANSLATIONS.km["login.promptLink"] = "ចុះឈ្មោះ";
TRANSLATIONS.km["signup.title"] = "ចុះឈ្មោះ";
TRANSLATIONS.km["signup.description"] = "បង្កើតគណនីដើម្បីចូលរួមបណ្ណសារ។";
TRANSLATIONS.km["signup.promptA"] = "មានគណនីរួចហើយ?";
TRANSLATIONS.km["signup.promptLink"] = "ចូល";

TRANSLATIONS.km["contribute.title"] = "ចូលរួមចំណែកអត្ថបទ";
TRANSLATIONS.km["contribute.description"] =
  "បន្ថែមនំខ្មែរ និងរឿងរ៉ាវរបស់នំទៅក្នុងបណ្ណសារ។ អត្ថបទនេះនឹងភ្ជាប់ជាមួយគណនីរបស់អ្នក ហើយឈ្មោះរបស់អ្នកនឹងបង្ហាញក្នុងប្រអប់អ្នកចូលរួមចំណែក។";
TRANSLATIONS.km["contribute.loginFirst"] =
  "មានតែអ្នកចូលរួមដែលបានចូលប្រើប៉ុណ្ណោះដែលអាចបន្ថែមការចូលរួមក្នុងបណ្ណសារបាន។";
TRANSLATIONS.km["contribute.logInButton"] = "ចូលដើម្បីចូលរួម";

TRANSLATIONS.km["myEntries.title"] = "អត្ថបទរបស់ខ្ញុំ";
TRANSLATIONS.km["myEntries.description"] =
  "អត្ថបទដែលអ្នកបានចូលរួមចំណែក ព្រមទាំងស្ថានភាពនៃការត្រួតពិនិត្យ។";
TRANSLATIONS.km["myEntries.logIn"] = "ចូលដើម្បីមើលការចូលរួមរបស់អ្នក។";
TRANSLATIONS.km["myEntries.statusLabel"] = "ស្ថានភាព";
TRANSLATIONS.km["myEntries.statusPending"] = "កំពុងរង់ចាំ";
TRANSLATIONS.km["myEntries.statusPublished"] = "បានផ្សព្វផ្សាយ";
TRANSLATIONS.km["myEntries.statusReturned"] = "បានបដិសេធ";
TRANSLATIONS.km["myEntries.statusUnknown"] = "មិនស្គាល់";
TRANSLATIONS.km["myEntries.loadError"] = "ពេលនេះមិនអាចផ្ទុកការចូលរួមរបស់អ្នកបានទេ។";
TRANSLATIONS.km["myEntries.emptyA"] = "អ្នកមិនទាន់មានការចូលរួមនៅឡើយទេ។";
TRANSLATIONS.km["myEntries.addFirst"] = "បន្ថែមការចូលរួមដំបូង";

TRANSLATIONS.km["review.title"] = "បញ្ជីរង់ចាំពិនិត្យ";
TRANSLATIONS.km["review.description"] =
  "ផ្សព្វផ្សាយ ឬបញ្ជូនត្រឡប់មកវិញនូវអត្ថបទថ្មីៗ មុននឹងដាក់បញ្ចូលទៅក្នុងបណ្ណសារ។";
TRANSLATIONS.km["review.permission"] = "អ្នកមិនមានសិទ្ធិចូលមើលជួរពិនិត្យទេ។";
TRANSLATIONS.km["review.noPending"] = "មិនមានអត្ថបទរង់ចាំពិនិត្យទេ។";
TRANSLATIONS.km["review.pending"] = "កំពុងរង់ចាំ";
TRANSLATIONS.km["review.place"] = "ទីកន្លែង";
TRANSLATIONS.km["review.submitted"] = "កាលបរិច្ឆេទ";
TRANSLATIONS.km["review.notRecorded"] = "មិនមានកំណត់";
TRANSLATIONS.km["review.publish"] = "ផ្សព្វផ្សាយ";
TRANSLATIONS.km["review.return"] = "បដិសេធ";
TRANSLATIONS.km["review.failed"] =
  "ការផ្លាស់ប្តូរមិនត្រូវបានរក្សាទុកទេ។ សូមធ្វើឱ្យទំព័រស្រស់ រួចព្យាយាមម្តងទៀត។";
TRANSLATIONS.km["review.untitled"] = "នំអង្ករគ្មានឈ្មោះ";

TRANSLATIONS.km["entry.notFoundTitle"] = "រកមិនឃើញការចូលរួម";
TRANSLATIONS.km["entry.notFoundDesc"] =
  "ការចូលរួមនេះមិនមាន ឬពេលនេះមិនអាចផ្ទុកវាបានទេ។";
TRANSLATIONS.km["entry.backToArchive"] = "ត្រលប់ទៅបណ្ណសារ";
TRANSLATIONS.km["entry.breadcrumbArchive"] = "បណ្ណសារ";
TRANSLATIONS.km["entry.breadcrumbEntry"] = "ការចូលរួម";
TRANSLATIONS.km["entry.imageCaption"] = "កំណត់ត្រារស់របស់អាហារ អនុស្សាវរីយ៍ និងទីកន្លែងខ្មែរ។";
TRANSLATIONS.km["entry.eyebrow"] = "ការចូលរួមក្នុងបណ្ណសារ";
TRANSLATIONS.km["entry.contributor"] = "អ្នកចូលរួម";
TRANSLATIONS.km["entry.from"] = "មកពី";
TRANSLATIONS.km["entry.imageBadge"] = "រឿងរ៉ាវអំពីនំអង្ករ";
TRANSLATIONS.km["entry.ingredients"] = "គ្រឿងផ្សំ";
TRANSLATIONS.km["entry.howItIsMade"] = "របៀបធ្វើ";
TRANSLATIONS.km["entry.meaning"] = "អត្ថន័យចំពោះខ្ញុំ";
TRANSLATIONS.km["entry.untitled"] = "នំអង្ករគ្មានឈ្មោះ";
TRANSLATIONS.km["entry.edit"] = "កែសម្រួល";
TRANSLATIONS.km["entry.delete"] = "លុប";
TRANSLATIONS.km["entry.deleting"] = "កំពុងលុប…";
TRANSLATIONS.km["edit.title"] = "កែសម្រួលការចូលរួម";
TRANSLATIONS.km["edit.onlyOwner"] = "មានតែម្ចាស់ការចូលរួមប៉ុណ្ណោះដែលអាចកែសម្រួលវាបាន។";
TRANSLATIONS.km["edit.backToEntry"] = "ត្រលប់ទៅកាន់ការចូលរួម";

// End of dictionary. All keys exist in both languages so a missing key
// falls back to the key name (visible only if we forget to add a string).

// --------------------------------------------------------------------------
// Khmer descriptions for the live entry data. The entries table stores English
// descriptions; in Khmer mode these override them, keyed by the entry's Khmer
// title (stable across the archive). Place names and contributor names are
// never translated — they stay as the stored data.
// --------------------------------------------------------------------------
export const ENTRY_DESCRIPTIONS_KM = {
  "នំបទ": "ម្សៅអង្ករចំហុយស្រទាប់ទន់ៗ វេចខ្ចប់ដោយស្លឹកចេក និងមានស្នូលសណ្តែកបាយប្រៃ ម្រេចខ្មៅ និងសាច់ជ្រូកចិញ្ច្រាំ។",
  "នំគម": "នំម្សៅដំណើបស្នូលដូង វេចខ្ចប់ជាមួយស្លឹកចេកជារាងសាជី រួចយកទៅចំហុយ។",
  "នំក្រឡាន": "នំអង្ករដំណើបលាយជាមួយខ្ទិះដូង ស្ករ និងសណ្តែកខ្មៅ ច្រកចូលទៅក្នុងបំពង់ឬស្សី រួចយកទៅដុតរហូតដល់ឆ្អិនឈ្ងុយ។",
  "នំអន្សមចេក": "អង្ករដំណើបវេចខ្ចប់ដោយស្លឹកចេក មានស្នូលចេកទុំ និងខ្ទិះដូង ចងរឹតយ៉ាងណែនដោយខ្សែ រួចស្ងោររយៈពេលជាច្រើនម៉ោង។",
  "នំទ្រាប": "នំអង្ករដំណើបរសជាតិផ្អែមស្អិត ធ្វើពីស្ករត្នោត ខ្ទិះដូង និងល្ងលីង កាត់ជាចំណិតណែនៗ មានក្លិនឈ្ងុយឆ្ងាញ់។",
  "នំអាកោ": "នំចំហុយសាច់ទន់ស្ពោត ធ្វើពីម្សៅអង្ករផ្អាប់ ស្ករត្នោត និងទឹកដូង រោយពីលើដោយដូងកោសស្រស់ៗ។",
  "នំគ្រក់": "នំរាងពាក់កណ្តាលរង្វង់ពណ៌មាសស្រួយ ធ្វើពីម្សៅអង្ករ ខ្ទិះដូង និងស្លឹកខ្ទឹម ចាក់ចម្អិនក្នុងអំបែងដែកបុរាណ។",
  "នំគូឆាយ": "នំម្សៅអង្ករស្វិតទន់ មានស្នូលស្លឹកគូឆាយផ្សំគ្រឿង ចៀនលើខ្ទះសំប៉ែតរហូតដល់ស្រួយ ញ៉ាំផ្ទាប់ជាមួយទឹកជ្រលក់ទឹកស៊ីអ៊ីវម្ទេសខ្ទឹមសរសជាតិផ្អែម។",
};

// Returns the Khmer description for an entry when one exists, else null
// (the stored English description is then shown).
export function entryDescriptionKm(titleKhmer) {
  return ENTRY_DESCRIPTIONS_KM[titleKhmer] ?? null;
}

// --------------------------------------------------------------------------
// Khmer province/city names — for DISPLAY ONLY. The database stores the
// English names (the place column's check constraint allows only those), so
// we translate at render time in Khmer mode, never in the data.
// --------------------------------------------------------------------------
export const PROVINCES_KM = {
  "Phnom Penh": "រាជធានីភ្នំពេញ",
  "Banteay Meanchey": "ខេត្តបន្ទាយមានជ័យ",
  Battambang: "ខេត្តបាត់ដំបង",
  "Kampong Cham": "ខេត្តកំពង់ចាម",
  "Kampong Chhnang": "ខេត្តកំពង់ឆ្នាំង",
  "Kampong Speu": "ខេត្តកំពង់ស្ពឺ",
  "Kampong Thom": "ខេត្តកំពង់ធំ",
  Kampot: "ខេត្តកំពត",
  Kandal: "ខេត្តកណ្តាល",
  Kep: "ខេត្តកែប",
  "Koh Kong": "ខេត្តកោះកុង",
  Kratie: "ខេត្តក្រចេះ",
  Mondulkiri: "ខេត្តមណ្ឌលគិរី",
  "Oddar Meanchey": "ខេត្តឧត្តរមានជ័យ",
  Pailin: "ខេត្តប៉ៃលិន",
  "Preah Sihanouk": "ខេត្តព្រះសីហនុ",
  "Preah Vihear": "ខេត្តព្រះវិហារ",
  "Prey Veng": "ខេត្តព្រៃវែង",
  Pursat: "ខេត្តពោធិ៍សាត់",
  Ratanakiri: "ខេត្តរតនគិរី",
  "Siem Reap": "ខេត្តសៀមរាប",
  "Stung Treng": "ខេត្តស្ទឹងត្រែង",
  "Svay Rieng": "ខេត្តស្វាយរៀង",
  Takeo: "ខេត្តតាកែវ",
  "Tboung Khmum": "ខេត្តត្បូងឃ្មុំ",
};

export const COUNTRY_KM = { Cambodia: "កម្ពុជា" };

// Translates a stored place string (English province/city, comma-separated)
// for Khmer display. Unknown segments stay as stored.
export function placeKm(text) {
  if (!text) return text;
  return text
    .split(",")
    .map((part) => part.trim())
    .map((part) => PROVINCES_KM[part] ?? COUNTRY_KM[part] ?? part)
    .join(", ");
}

// --------------------------------------------------------------------------
// Khmer translations of each entry's detailed sections, keyed by the entry's
// Khmer title (stable). Used in Khmer mode on the entry detail page; the
// database keeps the English text.
// --------------------------------------------------------------------------
export const ENTRY_DETAILS_KM = {
  "នំបទ": {
    ingredients:
      "ម្សៅអង្ករ ខ្ទិះដូង ទឹក អំបិល សាច់ជ្រូកចិញ្ច្រាំ សណ្តែកបាយចំហុយ ខ្ទឹមស ខ្ទឹមក្រហម ទឹកត្រី ស្ករត្នោត ម្រេចខ្មៅ ប្រេងឆា និងស្លឹកចេក ញ៉ាំផ្ទាប់ជាមួយទឹកត្រីជូរអែម។",
    how_it_is_made:
      "យកសណ្តែកបាយទៅចំហុយឱ្យឆ្អិន រួចកិនឬបុកឱ្យម៉ដ្ឋ ហើយច្របល់ជាមួយសាច់ជ្រូកចិញ្ច្រាំដែលឆាជាមួយខ្ទឹមស ខ្ទឹមក្រហម ទឹកត្រី ស្ករត្នោត និងម្រេចខ្មៅ។ ដោយឡែក លាយម្សៅអង្ករ ខ្ទិះដូង ទឹក និងអំបិលចូលគ្នាឱ្យរលាយសព្វល្អ។ យកស្លឹកចេកដែលរោលភ្លើងឱ្យទន់មកលាបប្រេងឆា បន្ទាប់មកវៀសម្សៅស្តើងៗពីលើ ដាក់ស្នូលសាច់ជ្រូកសណ្តែកបាយចំកណ្តាល រួចបត់ជារាងបួនជ្រុងទ្រវែងស្អាត ហើយយកទៅចំហុយរហូតដល់ម្សៅឆ្អិនឡើងថ្លា និងទន់ល្អ។",
    meaning:
      "ការញ៉ាំនំបទក្តៅៗជាមួយទឹកត្រីជូរអែម តែងធ្វើឱ្យខ្ញុំនឹកឃើញដល់បរិយាកាសផ្សារពេលព្រឹកដ៏អ៊ូអរនៅខេត្តបាត់ដំបង និងរសជាតិអាហារពេលព្រឹកបែបគ្រួសារដ៏កក់ក្តៅ។",
  },
  "នំគម": {
    ingredients:
      "ម្សៅដំណើប ទឹកក្តៅឧណ្ហៗ ដូងទុំកោសស្រស់ៗ ស្ករត្នោត ស្លឹកតើយ អំបិលមួយចឹប ប្រេងឆា និងស្លឹកចេកស្រស់។",
    how_it_is_made:
      "កូរដូងកោសស្រស់ៗជាមួយស្ករត្នោត ស្លឹកតើយ និងអំបិលមួយចឹបលើភ្លើងតិចៗ រហូតដល់ស្អិតឡើងជើងអង្ក្រង និងមានក្លិនឈ្ងុយ រួចទុកឱ្យត្រជាក់ហើយលុញជាដុំមូលតូចៗ។ បន្ទាប់មក លាយម្សៅដំណើបជាមួយទឹកក្តៅឧណ្ហៗ រួចច្របាច់ឱ្យទន់ស្វិតល្អ ហើយយកមកសង្កត់ឱ្យសំប៉ែតដើម្បីខ្ចប់ស្នូលដូងផ្អែមខាងក្នុង។ យកនំដែលលុញរួចទៅដាក់ក្នុងស្លឹកចេកលាបប្រេងឆា រួចវេចខ្ចប់ជារាងសាជីស្រួចស្អាត ហើយយកទៅចំហុយរហូតដល់ឆ្អិនទន់ និងរលោងល្អ។",
    meaning:
      "នំគមតែងត្រូវបានរៀបចំគូជាមួយនំអន្សមក្នុងពិធីបុណ្យភ្ជុំបិណ្ឌ និងពិធីមង្គលការខ្មែរ ដែលជានិមិត្តរូបតំណាងឱ្យមេបា និងការដឹងគុណយ៉ាងជ្រាលជ្រៅចំពោះបុព្វការីជន។",
  },
  "នំក្រឡាន": {
    ingredients:
      "អង្ករដំណើប ខ្ទិះដូង ស្ករ អំបិលបន្តិច ដូងកាត់តូចៗ សណ្តែកខ្មៅស្ងោរឆ្អិន បំពង់ឬស្សី និងស្រកីដូង ឬស្លឹកចេកសម្រាប់ធ្វើច្នុក។",
    how_it_is_made:
      "លាងអង្ករដំណើបឱ្យស្អាត រួចច្របល់ជាមួយខ្ទិះដូង ស្ករ អំបិលបន្តិច ដូងកាត់តូចៗ និងសណ្តែកខ្មៅដែលស្ងោរឆ្អិនស្រាប់ ឱ្យសព្វសាច់ល្អ។ រួចច្រកចូលទៅក្នុងបំពង់ឬស្សីដែលស្អាតល្អ ហើយដោតមាត់បំពង់ដោយស្រកីដូង ឬស្លឹកចេក។ យកទៅដុតលើភ្លើងមួយចម្ហៀង ត្រឡប់ចុះឡើងរហូតដល់ឆ្អិនសព្វ រួចសកសំបកឬស្សីឱ្យស្តើង ដើម្បីងាយស្រួលបកទទួលទាន។",
    meaning:
      "ក្រឡានជានំប្រពៃណីខ្មែរមានប្រវត្តិយូរលង់ តែងត្រូវបានធ្វើ និងចែករំលែកក្នុងឱកាសបុណ្យទាន និងពេញនិយមលក់តាមមុខផ្លូវ ដែលឆ្លុះបញ្ចាំងពីភាពអត់ធ្មត់ និងជំនាញដ៏ប៉ិនប្រសប់ក្នុងការដុតបាយដំណើបក្នុងបំពង់ឬស្សី។",
  },
  "នំអន្សមចេក": {
    ingredients:
      "អង្ករដំណើប ខ្ទិះដូង អំបិល ចេកណាំវ៉ាទុំ ស្ករ ស្លឹកចេកស្រស់ និងខ្សែចង។",
    how_it_is_made:
      "លាងអង្ករដំណើបឱ្យស្អាត រួចយកទៅច្របល់ផ្អាប់ជាមួយខ្ទិះដូង និងអំបិល ចំណែកឯចេកណាំវ៉ាទុំត្រូវបកសំបក ហើយប្រឡាក់ជាមួយស្ករ និងអំបិល ដើម្បីឱ្យសាច់ចេកឡើងពណ៌ក្រហមស្អាតពេលឆ្អិន។ ជូតស្លឹកចេកឱ្យស្អាត រួចតម្រៀបត្រួតគ្នា ដាក់អង្ករដំណើបរាយឱ្យស្មើ ដាក់ចេកមួយផ្លែចំកណ្តាល ហើយមូរខ្ចប់ឱ្យណែនជារាងមូលទ្រវែង បត់ក្បាលកន្ទុយ រួចចងរឹតដោយខ្សែឱ្យជាប់ និងយកទៅស្ងោររយៈពេលជាច្រើនម៉ោងរហូតដល់ឆ្អិនទន់ល្អ។",
    meaning:
      "ជានំដែលមិនអាចខ្វះបានក្នុងពិធីបុណ្យភ្ជុំបិណ្ឌ និងបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិ នំអន្សមចេកតំណាងឱ្យការដឹងគុណចំពោះភោគផល សាមគ្គីភាពគ្រួសារ និងភក្តីភាពចំពោះចាស់ទុំ និងបុព្វការីជន។",
  },
  "នំទ្រាប": {
    ingredients:
      "អង្ករដំណើប ស្ករត្នោត ខ្ទិះដូង ល្ង អំបិលមួយចឹប និងស្លឹកចេក។",
    how_it_is_made:
      "យកអង្ករដំណើបដែលត្រាំរួចទៅចំហុយ ឬដាំឱ្យឆ្អិនទន់ល្អ។ បន្ទាប់មក ដាក់ស្ករត្នោតរំងាស់ជាមួយខ្ទិះដូង និងអំបិលមួយចឹបលើភ្លើង រហូតដល់រលាយចូលគ្នា និងឡើងក្លិនឈ្ងុយ រួចចាក់បាយដំណើបឆ្អិនចូល ហើយកូរជាប់ជានិច្ចរហូតដល់ស្អិតរលោង និងឡើងជើងអង្ក្រង។ ដួសនំដាក់សង្កត់ឱ្យស្មើក្នុងថាសដែលទ្រាប់ដោយស្លឹកចេក រោយល្ងលីងពីលើ ទុកឱ្យត្រជាក់រឹងល្អ រួចកាត់ជាចំណិតរាងបួនជ្រុងស្មើ។",
    meaning:
      "នំទ្រាបតែងត្រូវបានយកទៅប្រគេនព្រះសង្ឃ និងចែករំលែកគ្នានៅតាមវត្តអារាមនាឱកាសបុណ្យភ្ជុំបិណ្ឌ ដោយរសជាតិផ្អែមឈ្ងុយនៃស្ករត្នោតតំណាងឱ្យសន្តានចិត្តសប្បុរស ភាពកក់ក្តៅ និងការរួបរួមគ្នាក្នុងសហគមន៍។",
  },
  "នំអាកោ": {
    ingredients:
      "ម្សៅអង្ករ ទឹក មេដំបែ ស្ករ ខ្ទិះដូង អំបិលមួយចឹប និងដូងកោសស្រស់ៗសម្រាប់រោយពីលើ។",
    how_it_is_made:
      "លាយម្សៅអង្ករជាមួយទឹក មេដំបែ និងស្ករឱ្យសព្វ រួចផ្អាប់ទុកចោលរយៈពេលជាច្រើនម៉ោង រហូតដល់ម្សៅឡើងពពុះ និងធូរស្រាលល្អ។ បន្ទាប់មក ចាក់ខ្ទិះដូង និងអំបិលមួយចឹបចូល កូរថ្នមៗឱ្យចូលគ្នា រួចដួសដាក់ក្នុងកូនពែងតូចៗ ហើយយកទៅចំហុយលើទឹកពុះខ្លាំងរហូតដល់សាច់នំទន់ស្ពោត និងរីកបែកមាត់ស្អាត រួចរោយដូងកោសស្រស់ៗពីលើពេលទទួលទាន។",
    meaning:
      "នំអាកោធ្វើឱ្យខ្ញុំនឹកឃើញដល់ភាពអ៊ូអរនៃផ្សារខ្មែរពីសម័យមុន ដែលរូបរាងរីកបែកមាត់របស់នំនេះតំណាងឱ្យភាពរីកចម្រើន និងសុភមង្គល។",
  },
  "នំគ្រក់": {
    ingredients:
      "ម្សៅអង្ករ ខ្ទិះដូង ទឹក ស្ករ អំបិល ស្លឹកខ្ទឹមហាន់ល្អិតៗ និងប្រេងឆា ញ៉ាំផ្ទាប់ជាមួយទឹកត្រីជូរអែម។",
    how_it_is_made:
      "លាយម្សៅអង្ករ ខ្ទិះដូង ទឹក ស្ករ និងអំបិលចូលគ្នាឱ្យរលាយសព្វល្អ រួចបង់ស្លឹកខ្ទឹមហាន់ល្អិតៗចូល។ ដាក់អំបែងដែក ឬអំបែងដីលើភ្លើងក្តៅល្មម លាបប្រេងឆាក្នុងរន្ធនីមួយៗឱ្យសព្វ រួចចាក់ម្សៅចូល ហើយគ្របគម្របទុកមួយសន្ទុះ រហូតដល់បាតនំឡើងពណ៌មាសស្រួយ ឯសាច់ខាងក្នុងនៅទន់ឈ្ងុយ។",
    meaning:
      "ពេលញ៉ាំក្តៅៗជាមួយទឹកត្រីជូរអែម នំគ្រក់ឆ្លុះបញ្ចាំងពីវប្បធម៌អាហារតាមដងផ្លូវដ៏រួសរាយរាក់ទាក់របស់ខ្មែរ ដែលតែងទាក់ទាញអ្នកភូមិឱ្យមកជួបជុំគ្នាជុំវិញចង្ក្រាននំដ៏ឈ្ងុយឈ្ងប់។",
  },
  "នំគូឆាយ": {
    ingredients:
      "ម្សៅអង្ករ ម្សៅឆា ទឹកដាំពុះ ប្រេងឆា ស្លឹកគូឆាយស្រស់ អំបិល ស្ករ និងម្សៅសូដា ញ៉ាំជាមួយទឹកជ្រលក់ទឹកស៊ីអ៊ីវ ស្ករត្នោត ទឹកខ្មេះ ខ្ទឹមស និងម្ទេស។",
    how_it_is_made:
      "ចាក់ទឹកដាំពុះ និងប្រេងឆាចូលក្នុងម្សៅអង្ករ និងម្សៅឆា រួចច្របាច់ឱ្យក្លាយជាម្សៅទន់ស្វិតរលោងល្អ។ ច្របល់ស្លឹកគូឆាយហាន់ជាមួយអំបិល ស្ករ និងម្សៅសូដាបន្តិចដើម្បីរក្សាពណ៌បៃតងស្រស់ រួចយកមកខ្ចប់ក្នុងបន្ទះម្សៅស្តើងៗ យកទៅចំហុយរហូតដល់ម្សៅឆ្អិនឡើងថ្លា និងស្វិត បន្ទាប់មកយកទៅចៀនលើខ្ទះប្រេងឱ្យស្រួយពណ៌មាសនៅគែមខាងក្រៅ។",
    meaning:
      "នំគូឆាយឆ្លុះបញ្ចាំងពីភាពសម្បូរបែបនៃអាហារតាមដងផ្លូវនៅរាជធានីភ្នំពេញ ដែលរួមបញ្ចូលគ្នានូវក្លិនឈ្ងុយនៃស្លឹកគូឆាយ ជាមួយនឹងភាពស្រួយខាងក្រៅ និងទន់ស្វិតខាងក្នុងគួរឱ្យចង់ញ៉ាំ។",
  },
};

// Returns the Khmer detail sections for an entry when they exist, else null
// (the stored English sections are then shown).
export function entryDetailKm(titleKhmer) {
  return ENTRY_DETAILS_KM[titleKhmer] ?? null;
}