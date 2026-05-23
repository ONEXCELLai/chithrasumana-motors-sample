// data/cars.ts
export const cars = [
  {
    id: 'toyota-taisor',
    brand: 'Toyota',
    model: 'Urban Cruiser Taisor V Grade',
    year: 2026,
    priceLabel: 'Rs. 12.5 Million',
    priceValue: 12500000,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200', // Exterior
      'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=1200', // Interior
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1200'  // Detail
    ],
    desc: 'Experience modern urban mobility. Top-spec Taisor with smart hybrid engine. Direct import from Japan.',
    engine: '1.0L Turbo Boosterjet Hybrid',
    mileage: 'Delivery Mileage',
    exteriorColor: 'Lucent Orange',
    interiorColor: 'Dual-tone Black / Bordeaux',
    transmission: 'Automatic',
    isNewArrival: true
  },
  {
    id: 'honda-civic-type-r',
    brand: 'Honda',
    model: 'Civic Type R (FL5)',
    year: 2024,
    priceLabel: 'Rs. 28.5 Million',
    priceValue: 28500000,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    gallery: [
      'https://images.unsplash.com/photo-1620021591142-db6290875e53?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1611821064430-0d4022cb4ffa?auto=format&fit=crop&q=80&w=1200'
    ],
    desc: 'The ultimate front-wheel-drive track weapon. Perfectly balanced, meticulously engineered by Honda.',
    engine: '2.0L VTEC Turbo',
    mileage: '1,200 km',
    exteriorColor: 'Championship White',
    interiorColor: 'Type R Red / Black',
    transmission: '6-Speed Manual',
    isNewArrival: true
  },
  {
    id: 'mercedes-benz-c300',
    brand: 'Mercedes',
    model: 'C-Class C300 AMG Line',
    year: 2024,
    priceLabel: 'Rs. 38.0 Million',
    priceValue: 38000000,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=1200'
    ],
    desc: 'Pure German luxury and performance. The AMG line offers aggressive styling with unparalleled interior comfort.',
    engine: '2.0L Inline-4 Turbo Mild Hybrid',
    mileage: '3,500 km',
    exteriorColor: 'Obsidian Black',
    interiorColor: 'Macchiato Beige Leather',
    transmission: '9G-TRONIC Auto',
    isNewArrival: true
  },
  {
    id: 'suzuki-fronx',
    brand: 'Suzuki',
    model: 'Fronx Alfa AT Smart Hybrid',
    year: 2026,
    priceLabel: 'Rs. 10.8 Million',
    priceValue: 10800000,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=1200'
    ],
    desc: 'The perfect compact crossover. Exceptional fuel economy and automatic transmission.',
    engine: '1.0L Turbo Hybrid',
    mileage: 'Delivery Mileage',
    exteriorColor: 'Arctic White',
    interiorColor: 'Black / Grey Cloth',
    transmission: 'Automatic',
    isNewArrival: false
  },
  {
    id: 'toyota-prado',
    brand: 'Toyota',
    model: 'Land Cruiser Prado J150',
    year: 2024,
    priceLabel: 'Rs. 45.0 Million',
    priceValue: 45000000,
    image: 'https://images.unsplash.com/photo-1494905998402-395d579af36f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    gallery: [
      'https://images.unsplash.com/photo-1590362891991-f7004f11370e?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=1200'
    ],
    desc: 'Off-road capability meets refined comfort. Extremely low-mileage direct import with verified history.',
    engine: '2.8L Diesel Turbo',
    mileage: '2,500 km',
    exteriorColor: 'Super White',
    interiorColor: 'Beige Leather',
    transmission: '6-Speed Automatic',
    isNewArrival: false
  },
  // ... (කලින් තිබුණු කාර් ටිකට පස්සේ මේ ටික දාන්න)
  {
    id: 'nissan-gtr-r35',
    brand: 'Nissan',
    model: 'GT-R R35 Premium Edition',
    year: 2024,
    priceLabel: 'Rs. 42.0 Million',
    priceValue: 42000000,
    image: 'https://images.unsplash.com/photo-1537984822441-cff330075342?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    gallery: [
      'https://images.unsplash.com/photo-1600706432502-77a0e2e32770?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1611821064430-0d4022cb4ffa?auto=format&fit=crop&q=80&w=1200'
    ],
    desc: 'Godzilla returns. Unmatched acceleration and all-wheel-drive grip from the legendary VR38DETT engine.',
    engine: '3.8L Twin-Turbo V6',
    mileage: '3,800 km',
    exteriorColor: 'Bayside Blue',
    interiorColor: 'Black / Red Leather',
    transmission: '6-Speed Dual-Clutch',
    isNewArrival: false
  },
  {
    id: 'lexus-rx500h',
    brand: 'Lexus',
    model: 'RX 500h F Sport Performance',
    year: 2025,
    priceLabel: 'Rs. 55.0 Million',
    priceValue: 55000000,
    image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=1200'
    ],
    desc: 'The pinnacle of Japanese luxury SUVs. Featuring the new DIRECT4 all-wheel drive and a potent hybrid powertrain.',
    engine: '2.4L Turbo Hybrid',
    mileage: 'Delivery Mileage',
    exteriorColor: 'Ultra White',
    interiorColor: 'Rioja Red Leather',
    transmission: '6-Speed Automatic',
    isNewArrival: true
  },
  {
    id: 'toyota-alphard',
    brand: 'Toyota',
    model: 'Alphard Executive Lounge',
    year: 2024,
    priceLabel: 'Rs. 48.0 Million',
    priceValue: 48000000,
    image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    gallery: [
      'https://images.unsplash.com/photo-1629897048514-3dd74142fbce?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=1200'
    ],
    desc: 'First-class travel on the road. The ultimate VIP transport with unparalleled second-row comfort and privacy.',
    engine: '2.5L Hybrid',
    mileage: '1,500 km',
    exteriorColor: 'Precious Black Pearl',
    interiorColor: 'Beige Premium Nappa',
    transmission: 'E-CVT',
    isNewArrival: false
  }
];