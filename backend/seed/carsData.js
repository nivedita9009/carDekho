// Realistic base car definitions (Indian market, 2024-2025 pricing in
// INR lakhs). Each base entry generates TWO trims (a value trim and a
// loaded/top trim) via buildVariants() below, giving a dataset of 60+
// distinct cars without hand-typing every single field twice.

const FEATURE_POOL = {
  base: [
    "Power Steering",
    "Power Windows",
    "Central Locking",
    "ABS",
    "Dual Airbags",
    "Bluetooth Connectivity",
    "Rear Parking Sensors",
  ],
  mid: [
    "Touchscreen Infotainment",
    "Android Auto & Apple CarPlay",
    "Automatic Climate Control",
    "Steering Mounted Controls",
    "Rear AC Vents",
    "Alloy Wheels",
    "Keyless Entry",
  ],
  top: [
    "Sunroof",
    "6 Airbags",
    "360 Camera",
    "Cruise Control",
    "Ventilated Seats",
    "Wireless Charging",
    "ADAS (Level 2)",
    "Connected Car Tech",
    "Leatherette Upholstery",
  ],
};

const REVIEW_AUTHORS = [
  "Rohan S.", "Priya M.", "Amitabh K.", "Sneha R.", "Vikram T.",
  "Anjali D.", "Karan V.", "Meera P.", "Suresh N.", "Divya L.",
];

function pick(arr, n, seedOffset = 0) {
  return arr.filter((_, i) => (i + seedOffset) % 2 === 0).slice(0, n);
}

function generateReviews(rating, count = 3) {
  const templates = [
    (r) => `Comfortable for daily commute, ${r >= 4 ? "very satisfied" : "decent for the price"} overall.`,
    (r) => `${r >= 4 ? "Great" : "Average"} fuel efficiency in city traffic, matches the claimed mileage closely.`,
    (r) => `Build quality feels ${r >= 4 ? "solid" : "okay"}, after-sales service experience has been smooth.`,
    (r) => `Good value for money, ${r >= 4 ? "would definitely recommend" : "does the job without frills"}.`,
    (r) => `Highway stability is ${r >= 4 ? "impressive" : "acceptable"} at speeds above 100 km/h.`,
  ];
  return Array.from({ length: count }).map((_, i) => {
    const variance = (i % 2 === 0 ? 0.3 : -0.2);
    const r = Math.max(3, Math.min(5, Math.round(rating + variance)));
    return {
      author: REVIEW_AUTHORS[(i * 3) % REVIEW_AUTHORS.length],
      rating: r,
      comment: templates[i % templates.length](r),
    };
  });
}

// Each base defines the entry (value) trim; top trim is derived by
// scaling price/mileage/features/safety modestly upward.
const BASE_CARS = [
  { make: "Maruti Suzuki", model: "Alto K10", bodyType: "Hatchback", fuel: "Petrol", trans: "Manual", price: 4.0, mileage: 24.9, safety: 2, seats: 5, disp: "998 cc", power: "66 bhp", torque: "89 Nm", purpose: ["City", "Daily Commute"] },
  { make: "Maruti Suzuki", model: "Swift", bodyType: "Hatchback", fuel: "Petrol", trans: "Manual", price: 6.5, mileage: 22.4, safety: 3, seats: 5, disp: "1197 cc", power: "88 bhp", torque: "113 Nm", purpose: ["City", "Daily Commute"] },
  { make: "Maruti Suzuki", model: "Baleno", bodyType: "Hatchback", fuel: "Petrol", trans: "Automatic", price: 7.7, mileage: 22.3, safety: 3, seats: 5, disp: "1197 cc", power: "88 bhp", torque: "113 Nm", purpose: ["City", "Daily Commute"] },
  { make: "Maruti Suzuki", model: "Dzire", bodyType: "Sedan", fuel: "Petrol", trans: "Manual", price: 6.8, mileage: 24.1, safety: 3, seats: 5, disp: "1197 cc", power: "88 bhp", torque: "113 Nm", purpose: ["City", "Daily Commute"] },
  { make: "Maruti Suzuki", model: "Brezza", bodyType: "SUV", fuel: "Petrol", trans: "Automatic", price: 9.0, mileage: 19.8, safety: 4, seats: 5, disp: "1462 cc", power: "103 bhp", torque: "137 Nm", purpose: ["City", "Family", "Highway"] },
  { make: "Maruti Suzuki", model: "Ertiga", bodyType: "MUV", fuel: "Petrol", trans: "Manual", price: 8.9, mileage: 20.5, safety: 3, seats: 7, disp: "1462 cc", power: "103 bhp", torque: "137 Nm", purpose: ["Family", "Highway"] },
  { make: "Maruti Suzuki", model: "Grand Vitara", bodyType: "SUV", fuel: "Hybrid", trans: "Automatic", price: 13.5, mileage: 27.9, safety: 4, seats: 5, disp: "1490 cc", power: "115 bhp", torque: "141 Nm", purpose: ["City", "Family", "Highway"] },

  { make: "Hyundai", model: "Grand i10 Nios", bodyType: "Hatchback", fuel: "Petrol", trans: "Manual", price: 6.1, mileage: 20.3, safety: 3, seats: 5, disp: "1197 cc", power: "82 bhp", torque: "114 Nm", purpose: ["City", "Daily Commute"] },
  { make: "Hyundai", model: "i20", bodyType: "Hatchback", fuel: "Petrol", trans: "Automatic", price: 8.2, mileage: 20.0, safety: 3, seats: 5, disp: "1197 cc", power: "82 bhp", torque: "115 Nm", purpose: ["City", "Daily Commute"] },
  { make: "Hyundai", model: "Aura", bodyType: "Sedan", fuel: "CNG", trans: "Manual", price: 7.3, mileage: 27.4, safety: 3, seats: 5, disp: "1197 cc", power: "68 bhp", torque: "95 Nm", purpose: ["City", "Daily Commute"] },
  { make: "Hyundai", model: "Venue", bodyType: "SUV", fuel: "Petrol", trans: "Automatic", price: 10.2, mileage: 18.8, safety: 4, seats: 5, disp: "998 cc", power: "118 bhp", torque: "172 Nm", purpose: ["City", "Family"] },
  { make: "Hyundai", model: "Creta", bodyType: "SUV", fuel: "Diesel", trans: "Automatic", price: 15.0, mileage: 21.3, safety: 5, seats: 5, disp: "1493 cc", power: "114 bhp", torque: "250 Nm", purpose: ["Family", "Highway", "Adventure"] },
  { make: "Hyundai", model: "Alcazar", bodyType: "SUV", fuel: "Diesel", trans: "Automatic", price: 17.5, mileage: 19.6, safety: 5, seats: 7, disp: "1493 cc", power: "114 bhp", torque: "250 Nm", purpose: ["Family", "Highway"] },
  { make: "Hyundai", model: "Verna", bodyType: "Sedan", fuel: "Petrol", trans: "Automatic", price: 12.3, mileage: 20.6, safety: 5, seats: 5, disp: "1497 cc", power: "113 bhp", torque: "144 Nm", purpose: ["City", "Highway"] },

  { make: "Tata", model: "Tiago", bodyType: "Hatchback", fuel: "Petrol", trans: "Manual", price: 6.0, mileage: 20.0, safety: 4, seats: 5, disp: "1199 cc", power: "86 bhp", torque: "113 Nm", purpose: ["City", "Daily Commute"] },
  { make: "Tata", model: "Tigor", bodyType: "Sedan", fuel: "Electric", trans: "Automatic", price: 12.5, mileage: 315, safety: 4, seats: 5, disp: "N/A", power: "74 bhp", torque: "170 Nm", purpose: ["City", "Daily Commute"], mileageUnit: "km/charge" },
  { make: "Tata", model: "Altroz", bodyType: "Hatchback", fuel: "Diesel", trans: "Manual", price: 8.5, mileage: 23.0, safety: 5, seats: 5, disp: "1497 cc", power: "89 bhp", torque: "200 Nm", purpose: ["City", "Highway"] },
  { make: "Tata", model: "Punch", bodyType: "SUV", fuel: "Petrol", trans: "Manual", price: 7.0, mileage: 20.1, safety: 5, seats: 5, disp: "1199 cc", power: "86 bhp", torque: "113 Nm", purpose: ["City", "Family"] },
  { make: "Tata", model: "Nexon", bodyType: "SUV", fuel: "Petrol", trans: "Automatic", price: 11.5, mileage: 17.4, safety: 5, seats: 5, disp: "1199 cc", power: "118 bhp", torque: "170 Nm", purpose: ["City", "Family", "Highway"] },
  { make: "Tata", model: "Nexon EV", bodyType: "SUV", fuel: "Electric", trans: "Automatic", price: 14.5, mileage: 465, safety: 5, seats: 5, disp: "N/A", power: "127 bhp", torque: "215 Nm", purpose: ["City", "Family"], mileageUnit: "km/charge" },
  { make: "Tata", model: "Harrier", bodyType: "SUV", fuel: "Diesel", trans: "Automatic", price: 21.0, mileage: 16.8, safety: 5, seats: 5, disp: "1956 cc", power: "168 bhp", torque: "350 Nm", purpose: ["Family", "Highway", "Adventure"] },
  { make: "Tata", model: "Safari", bodyType: "SUV", fuel: "Diesel", trans: "Automatic", price: 22.5, mileage: 16.1, safety: 5, seats: 7, disp: "1956 cc", power: "168 bhp", torque: "350 Nm", purpose: ["Family", "Highway", "Adventure"] },

  { make: "Mahindra", model: "Bolero", bodyType: "SUV", fuel: "Diesel", trans: "Manual", price: 9.9, mileage: 15.3, safety: 3, seats: 7, disp: "1493 cc", power: "75 bhp", torque: "210 Nm", purpose: ["Family", "Adventure", "Highway"] },
  { make: "Mahindra", model: "Bolero Neo", bodyType: "SUV", fuel: "Diesel", trans: "Manual", price: 10.5, mileage: 17.3, safety: 3, seats: 7, disp: "1497 cc", power: "100 bhp", torque: "260 Nm", purpose: ["Family", "Adventure"] },
  { make: "Mahindra", model: "XUV300", bodyType: "SUV", fuel: "Petrol", trans: "Automatic", price: 11.2, mileage: 18.1, safety: 5, seats: 5, disp: "1197 cc", power: "110 bhp", torque: "200 Nm", purpose: ["City", "Family"] },
  { make: "Mahindra", model: "Scorpio-N", bodyType: "SUV", fuel: "Diesel", trans: "Automatic", price: 16.5, mileage: 15.8, safety: 5, seats: 7, disp: "2184 cc", power: "172 bhp", torque: "370 Nm", purpose: ["Family", "Adventure", "Highway"] },
  { make: "Mahindra", model: "XUV700", bodyType: "SUV", fuel: "Diesel", trans: "Automatic", price: 19.5, mileage: 16.0, safety: 5, seats: 7, disp: "2184 cc", power: "182 bhp", torque: "420 Nm", purpose: ["Family", "Adventure", "Highway"] },
  { make: "Mahindra", model: "Thar", bodyType: "SUV", fuel: "Diesel", trans: "Manual", price: 14.5, mileage: 15.2, safety: 4, seats: 4, disp: "2184 cc", power: "130 bhp", torque: "300 Nm", purpose: ["Adventure"] },

  { make: "Honda", model: "Amaze", bodyType: "Sedan", fuel: "Petrol", trans: "Manual", price: 8.0, mileage: 18.6, safety: 4, seats: 5, disp: "1199 cc", power: "89 bhp", torque: "110 Nm", purpose: ["City", "Daily Commute"] },
  { make: "Honda", model: "City", bodyType: "Sedan", fuel: "Petrol", trans: "Automatic", price: 13.0, mileage: 18.4, safety: 5, seats: 5, disp: "1498 cc", power: "119 bhp", torque: "145 Nm", purpose: ["City", "Highway"] },
  { make: "Honda", model: "Elevate", bodyType: "SUV", fuel: "Petrol", trans: "Automatic", price: 13.5, mileage: 16.9, safety: 5, seats: 5, disp: "1498 cc", power: "119 bhp", torque: "145 Nm", purpose: ["City", "Family", "Highway"] },

  { make: "Toyota", model: "Glanza", bodyType: "Hatchback", fuel: "Petrol", trans: "Automatic", price: 8.3, mileage: 22.3, safety: 3, seats: 5, disp: "1197 cc", power: "88 bhp", torque: "113 Nm", purpose: ["City", "Daily Commute"] },
  { make: "Toyota", model: "Urban Cruiser Taisor", bodyType: "SUV", fuel: "Petrol", trans: "Automatic", price: 9.6, mileage: 19.8, safety: 4, seats: 5, disp: "1462 cc", power: "103 bhp", torque: "137 Nm", purpose: ["City", "Family"] },
  { make: "Toyota", model: "Innova Crysta", bodyType: "MUV", fuel: "Diesel", trans: "Manual", price: 21.0, mileage: 15.6, safety: 4, seats: 7, disp: "2393 cc", power: "148 bhp", torque: "343 Nm", purpose: ["Family", "Highway"] },
  { make: "Toyota", model: "Innova Hycross", bodyType: "MUV", fuel: "Hybrid", trans: "Automatic", price: 24.5, mileage: 23.2, safety: 5, seats: 7, disp: "1987 cc", power: "184 bhp", torque: "188 Nm", purpose: ["Family", "Highway"] },
  { make: "Toyota", model: "Fortuner", bodyType: "SUV", fuel: "Diesel", trans: "Automatic", price: 37.0, mileage: 12.8, safety: 5, seats: 7, disp: "2755 cc", power: "201 bhp", torque: "500 Nm", purpose: ["Adventure", "Highway", "Family"] },

  { make: "Kia", model: "Sonet", bodyType: "SUV", fuel: "Petrol", trans: "Automatic", price: 10.5, mileage: 18.4, safety: 5, seats: 5, disp: "998 cc", power: "118 bhp", torque: "172 Nm", purpose: ["City", "Family"] },
  { make: "Kia", model: "Seltos", bodyType: "SUV", fuel: "Diesel", trans: "Automatic", price: 15.8, mileage: 20.8, safety: 5, seats: 5, disp: "1493 cc", power: "114 bhp", torque: "250 Nm", purpose: ["Family", "Highway", "Adventure"] },
  { make: "Kia", model: "Carens", bodyType: "MUV", fuel: "Diesel", trans: "Automatic", price: 16.0, mileage: 21.0, safety: 5, seats: 6, disp: "1493 cc", power: "114 bhp", torque: "250 Nm", purpose: ["Family", "Highway"] },

  { make: "MG", model: "Astor", bodyType: "SUV", fuel: "Petrol", trans: "Automatic", price: 12.5, mileage: 17.0, safety: 5, seats: 5, disp: "1498 cc", power: "138 bhp", torque: "220 Nm", purpose: ["City", "Family"] },
  { make: "MG", model: "Hector", bodyType: "SUV", fuel: "Diesel", trans: "Manual", price: 18.0, mileage: 16.6, safety: 4, seats: 5, disp: "1956 cc", power: "168 bhp", torque: "350 Nm", purpose: ["Family", "Highway"] },
  { make: "MG", model: "ZS EV", bodyType: "SUV", fuel: "Electric", trans: "Automatic", price: 19.5, mileage: 461, safety: 5, seats: 5, disp: "N/A", power: "174 bhp", torque: "280 Nm", purpose: ["City", "Family"], mileageUnit: "km/charge" },

  { make: "Skoda", model: "Kushaq", bodyType: "SUV", fuel: "Petrol", trans: "Automatic", price: 13.0, mileage: 18.0, safety: 5, seats: 5, disp: "1498 cc", power: "148 bhp", torque: "250 Nm", purpose: ["City", "Family", "Highway"] },
  { make: "Skoda", model: "Slavia", bodyType: "Sedan", fuel: "Petrol", trans: "Automatic", price: 13.5, mileage: 18.7, safety: 5, seats: 5, disp: "1498 cc", power: "148 bhp", torque: "250 Nm", purpose: ["City", "Highway"] },

  { make: "Volkswagen", model: "Taigun", bodyType: "SUV", fuel: "Petrol", trans: "Automatic", price: 13.2, mileage: 18.1, safety: 5, seats: 5, disp: "1498 cc", power: "148 bhp", torque: "250 Nm", purpose: ["City", "Family", "Highway"] },
  { make: "Volkswagen", model: "Virtus", bodyType: "Sedan", fuel: "Petrol", trans: "Automatic", price: 13.8, mileage: 19.4, safety: 5, seats: 5, disp: "1498 cc", power: "148 bhp", torque: "250 Nm", purpose: ["City", "Highway"] },
];

function avgOf(reviews) {
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return Number((sum / reviews.length).toFixed(1));
}

function buildVariants(base, index) {
  const isEV = base.fuel === "Electric";
  const mileageUnit = base.mileageUnit || "km/l";

  const valueTrim = {
    make: base.make,
    model: base.model,
    variant: isEV ? "Base" : `L${base.trans === "Manual" ? "Xi" : "Xi AT"}`,
    price: { min: Number(base.price.toFixed(1)), max: Number((base.price * 1.12).toFixed(1)) },
    fuelType: base.fuel,
    transmission: base.trans,
    mileage: base.mileage,
    mileageUnit,
    engine: { displacement: base.disp, power: base.power, torque: base.torque },
    safetyRating: base.safety,
    seatingCapacity: base.seats,
    bodyType: base.bodyType,
    purposeTags: base.purpose,
    features: pick([...FEATURE_POOL.base, ...FEATURE_POOL.mid], 6, index),
    pros: ["Strong fuel efficiency for the segment", "Low maintenance cost", "Compact and easy to drive in traffic"],
    cons: ["Fewer features at this trim", "Interior plastics feel basic"],
    reviews: (() => {
      const revs = generateReviews(4, 3);
      return revs;
    })(),
    images: [],
    launchYear: 2023 + (index % 2),
  };
  valueTrim.avgRating = avgOf(valueTrim.reviews);

  const topTrim = {
    make: base.make,
    model: base.model,
    variant: isEV ? "Long Range Top" : `ZXi+ ${base.trans === "Manual" ? "AT" : "AT Top"}`,
    price: {
      min: Number((base.price * 1.35).toFixed(1)),
      max: Number((base.price * 1.55).toFixed(1)),
    },
    fuelType: base.fuel,
    transmission: "Automatic",
    mileage: isEV ? Number((base.mileage * 1.05).toFixed(0)) : Number((base.mileage * 0.94).toFixed(1)),
    mileageUnit,
    engine: { displacement: base.disp, power: base.power, torque: base.torque },
    safetyRating: Math.min(5, base.safety + 1),
    seatingCapacity: base.seats,
    bodyType: base.bodyType,
    purposeTags: base.purpose,
    features: [...pick(FEATURE_POOL.mid, 4, index), ...pick(FEATURE_POOL.top, 5, index + 1)],
    pros: ["Loaded with top-end safety and convenience features", "Refined automatic transmission", "Strong resale value"],
    cons: ["Premium pricing compared to base trim", "Higher insurance cost"],
    reviews: generateReviews(Math.min(5, base.safety + 1), 4),
    images: [],
    launchYear: 2023 + (index % 2),
  };
  topTrim.avgRating = avgOf(topTrim.reviews);

  return [valueTrim, topTrim];
}

export const CARS_DATA = BASE_CARS.flatMap((base, i) => buildVariants(base, i));

export default CARS_DATA;
