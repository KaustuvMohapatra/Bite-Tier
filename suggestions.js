// Starter "Have you eaten here?" lists. Hand-picked well-known spots, not live data:
// places close or move, so check before you go. Add or edit freely.
// Keys are city slugs (lowercase, hyphenated). Aliases like "Bengaluru" are mapped in app.js.
window.SUGGESTIONS = {
  bangalore: {
    name: 'Bangalore', country: 'India',
    places: [
      { name: 'Mavalli Tiffin Rooms (MTR)', cuisine: 'South Indian breakfast', note: 'Rava idli, filter coffee' },
      { name: 'Vidyarthi Bhavan', cuisine: 'South Indian', note: 'Crispy masala dosa in Basavanagudi' },
      { name: 'Central Tiffin Room (CTR)', cuisine: 'South Indian', note: 'Benne masala dosa, Malleshwaram' },
      { name: 'Meghana Foods', cuisine: 'Andhra / biryani', note: 'Boneless chicken biryani' },
      { name: 'Nagarjuna', cuisine: 'Andhra meals', note: 'Spicy meals on a banana leaf' },
      { name: 'Truffles', cuisine: 'Burgers / cafe', note: 'Big burgers, student favourite' },
      { name: 'Toit', cuisine: 'Brewpub', note: 'Indiranagar craft beer & pizza' },
      { name: 'Brahmin\'s Coffee Bar', cuisine: 'South Indian', note: 'Idli-vada-chutney, standing only' },
      { name: 'Corner House', cuisine: 'Desserts', note: 'Death by Chocolate' },
      { name: 'Koshy\'s', cuisine: 'Cafe / Anglo-Indian', note: 'Old-school St. Marks Road classic' }
    ]
  },
  mumbai: {
    name: 'Mumbai', country: 'India',
    places: [
      { name: 'Britannia & Co.', cuisine: 'Parsi', note: 'Berry pulao, Ballard Estate' },
      { name: 'Kyani & Co.', cuisine: 'Irani cafe', note: 'Bun maska and chai' },
      { name: 'Trishna', cuisine: 'Seafood', note: 'Butter garlic crab' },
      { name: 'Bademiya', cuisine: 'Mughlai / street', note: 'Late-night kebab rolls, Colaba' },
      { name: 'Swati Snacks', cuisine: 'Gujarati snacks', note: 'Panki, sev puri' },
      { name: 'Cafe Madras', cuisine: 'South Indian', note: 'Matunga breakfast institution' },
      { name: 'Gajalee', cuisine: 'Malvani seafood', note: 'Bombil fry' },
      { name: 'Leopold Cafe', cuisine: 'Cafe / bar', note: 'Colaba landmark' }
    ]
  },
  delhi: {
    name: 'Delhi', country: 'India',
    places: [
      { name: 'Karim\'s', cuisine: 'Mughlai', note: 'Mutton korma near Jama Masjid' },
      { name: 'Paranthe Wali Gali', cuisine: 'Street food', note: 'Stuffed fried parathas, Chandni Chowk' },
      { name: 'Bukhara (ITC Maurya)', cuisine: 'North-West Frontier', note: 'Dal Bukhara, sikandari raan' },
      { name: 'Indian Accent', cuisine: 'Modern Indian', note: 'Splurge tasting menu' },
      { name: 'Kake Di Hatti', cuisine: 'Punjabi', note: 'Giant naans' },
      { name: 'Andhra Bhavan Canteen', cuisine: 'Andhra meals', note: 'Cheap, filling thali' },
      { name: 'Big Chill Cafe', cuisine: 'Cafe / Italian', note: 'Pasta and desserts' },
      { name: 'Saravana Bhavan, Connaught Place', cuisine: 'South Indian', note: 'Reliable dosa in CP' }
    ]
  },
  chennai: {
    name: 'Chennai', country: 'India',
    places: [
      { name: 'Murugan Idli Shop', cuisine: 'South Indian', note: 'Soft idlis, many chutneys' },
      { name: 'Ratna Cafe', cuisine: 'South Indian', note: 'Sambar idli, Triplicane' },
      { name: 'Saravana Bhavan', cuisine: 'South Indian', note: 'Mini tiffin and meals' },
      { name: 'Buhari', cuisine: 'Chettinad / Mughlai', note: 'Claims to have invented Chicken 65' },
      { name: 'Junior Kuppanna', cuisine: 'Kongunadu', note: 'Non-veg meals' },
      { name: 'Dakshin (Crowne Plaza)', cuisine: 'South Indian fine dining', note: 'Four-state South Indian menu' },
      { name: 'Sangeetha Veg', cuisine: 'South Indian', note: 'Ghee roast, filter coffee' }
    ]
  },
  hyderabad: {
    name: 'Hyderabad', country: 'India',
    places: [
      { name: 'Paradise', cuisine: 'Biryani', note: 'The famous one' },
      { name: 'Shah Ghouse', cuisine: 'Biryani / Hyderabadi', note: 'Haleem in Ramzan' },
      { name: 'Bawarchi', cuisine: 'Biryani', note: 'RTC X Roads' },
      { name: 'Cafe Bahar', cuisine: 'Biryani', note: 'Basheerbagh' },
      { name: 'Nimrah Cafe', cuisine: 'Irani cafe', note: 'Irani chai and Osmania biscuits by Charminar' },
      { name: 'Chutneys', cuisine: 'South Indian', note: 'Steamed dosa and many chutneys' }
    ]
  },
  kolkata: {
    name: 'Kolkata', country: 'India',
    places: [
      { name: 'Peter Cat', cuisine: 'Continental / Mughlai', note: 'Chelo kebab' },
      { name: 'Arsalan', cuisine: 'Biryani', note: 'Kolkata biryani with potato' },
      { name: 'Flurys', cuisine: 'Bakery / tearoom', note: 'Park Street breakfast' },
      { name: 'Kewpie\'s', cuisine: 'Bengali home-style', note: 'Thali in a house' },
      { name: '6 Ballygunge Place', cuisine: 'Bengali', note: 'Classic Bengali spread' },
      { name: 'Mitra Cafe', cuisine: 'Cutlets', note: 'Fish kabiraji' }
    ]
  },
  tokyo: {
    name: 'Tokyo', country: 'Japan',
    places: [
      { name: 'Ichiran', cuisine: 'Ramen', note: 'Solo booths, tonkotsu' },
      { name: 'AFURI', cuisine: 'Ramen', note: 'Yuzu shio ramen' },
      { name: 'Tsukiji Outer Market', cuisine: 'Seafood / street food', note: 'Sushi breakfast and snacks' },
      { name: 'Tonkatsu Maisen', cuisine: 'Tonkatsu', note: 'Aoyama, pork cutlet' },
      { name: 'Gonpachi Nishi-Azabu', cuisine: 'Izakaya', note: 'Big wooden hall, skewers and soba' }
    ]
  },
  bangkok: {
    name: 'Bangkok', country: 'Thailand',
    places: [
      { name: 'Jay Fai', cuisine: 'Thai street food', note: 'Crab omelette, long queue' },
      { name: 'Thipsamai', cuisine: 'Pad thai', note: 'Pad thai wrapped in egg' },
      { name: 'Yaowarat (Chinatown) street stalls', cuisine: 'Street food', note: 'Go at night' },
      { name: 'Som Tam Nua', cuisine: 'Isaan', note: 'Papaya salad and fried chicken' }
    ]
  },
  singapore: {
    name: 'Singapore', country: 'Singapore',
    places: [
      { name: 'Maxwell Food Centre', cuisine: 'Hawker', note: 'Tian Tian chicken rice' },
      { name: 'Lau Pa Sat', cuisine: 'Hawker', note: 'Satay street at night' },
      { name: 'JUMBO Seafood', cuisine: 'Seafood', note: 'Chilli crab' },
      { name: 'Song Fa Bak Kut Teh', cuisine: 'Bak kut teh', note: 'Peppery pork rib soup' }
    ]
  },
  dubai: {
    name: 'Dubai', country: 'UAE',
    places: [
      { name: 'Ravi Restaurant', cuisine: 'Pakistani', note: 'Cheap, legendary, Satwa' },
      { name: 'Al Ustad Special Kebab', cuisine: 'Iranian', note: 'Kebabs since the 70s' },
      { name: 'Arabian Tea House', cuisine: 'Emirati', note: 'Breakfast in Al Fahidi' },
      { name: 'Al Mallah', cuisine: 'Lebanese', note: 'Shawarma and fresh juice' }
    ]
  },
  london: {
    name: 'London', country: 'UK',
    places: [
      { name: 'Dishoom', cuisine: 'Bombay cafe', note: 'Bacon naan roll, black daal' },
      { name: 'Borough Market', cuisine: 'Market', note: 'Graze the stalls' },
      { name: 'Padella', cuisine: 'Pasta', note: 'Pici cacio e pepe' },
      { name: 'Beigel Bake', cuisine: 'Bagels', note: 'Salt beef bagel, Brick Lane, 24h' }
    ]
  },
  'new-york': {
    name: 'New York', country: 'USA',
    places: [
      { name: 'Katz\'s Delicatessen', cuisine: 'Deli', note: 'Pastrami on rye' },
      { name: 'Joe\'s Pizza', cuisine: 'Pizza', note: 'Classic NY slice' },
      { name: 'Los Tacos No. 1', cuisine: 'Tacos', note: 'Chelsea Market' },
      { name: 'Peter Luger', cuisine: 'Steakhouse', note: 'Brooklyn porterhouse' }
    ]
  },
  paris: {
    name: 'Paris', country: 'France',
    places: [
      { name: 'L\'As du Fallafel', cuisine: 'Falafel', note: 'Le Marais' },
      { name: 'Bouillon Chartier', cuisine: 'French bistro', note: 'Cheap classics in a grand hall' },
      { name: 'Le Relais de l\'Entrecôte', cuisine: 'Steak frites', note: 'One dish, secret sauce' },
      { name: 'Du Pain et des Idées', cuisine: 'Bakery', note: 'Escargot pastries' }
    ]
  },
  istanbul: {
    name: 'Istanbul', country: 'Turkey',
    places: [
      { name: 'Karaköy Güllüoğlu', cuisine: 'Baklava', note: 'Pistachio baklava' },
      { name: 'Çiya Sofrası', cuisine: 'Anatolian', note: 'Kadıköy, regional dishes' },
      { name: 'Hafız Mustafa', cuisine: 'Desserts', note: 'Turkish delight and puddings' },
      { name: 'Dürümzade', cuisine: 'Kebab', note: 'Adana dürüm' }
    ]
  }
};
