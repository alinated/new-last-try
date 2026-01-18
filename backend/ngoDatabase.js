const ngoDatabase = [
    {
        id: 1,
        name: "Food For All Foundation",
        distance: 2.5, // km
        contact: "+1-555-0101",
        operatingHours: "08:00 - 20:00",
        acceptedFoodType: ["packaged", "cooked"],
        bestDonationTime: "09:00 - 11:00",
        coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    {
        id: 2,
        name: "Community Kitchen Initiative",
        distance: 5.0,
        contact: "+1-555-0102",
        operatingHours: "10:00 - 22:00",
        acceptedFoodType: ["raw", "packaged"],
        bestDonationTime: "14:00 - 16:00",
        coordinates: { lat: 40.7328, lng: -73.9960 }
    },
    {
        id: 3,
        name: "Zero Hunger Drive",
        distance: 1.2,
        contact: "+1-555-0103",
        operatingHours: "24/7",
        acceptedFoodType: ["cooked", "raw", "packaged"],
        bestDonationTime: "Anytime",
        coordinates: { lat: 40.7028, lng: -74.0160 }
    },
    {
        id: 4,
        name: "City Harvest Project",
        distance: 8.5,
        contact: "+1-555-0104",
        operatingHours: "09:00 - 17:00",
        acceptedFoodType: ["raw", "packaged"],
        bestDonationTime: "09:00 - 12:00",
        coordinates: { lat: 40.7428, lng: -74.0260 }
    },
    {
        id: 5,
        name: "Helping Hands Food Bank",
        distance: 3.8,
        contact: "+1-555-0105",
        operatingHours: "08:00 - 18:00",
        acceptedFoodType: ["packaged"],
        bestDonationTime: "10:00 - 14:00",
        coordinates: { lat: 40.7228, lng: -74.0360 }
    }
];

module.exports = ngoDatabase;
