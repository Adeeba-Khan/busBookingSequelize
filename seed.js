const db = require("./utils/db-connection");

const User = require("./models/user");
const Bus = require("./models/buses");

const insertData = async () => {
    try {
        await db.sync();

        // Add Users
        await User.create({
            name: "Aman",
            email: "aman@gmail.com",
            phone: "9876543210"
        });

        await User.create({
            name: "Rahul",
            email: "rahul@gmail.com",
            phone: "9876543211"
        });

        await User.create({
            name: "Priya",
            email: "priya@gmail.com",
            phone: "9876543212"
        });

        // Add Buses
        await Bus.create({
            busName: "Volvo Express",
            busNumber: "DL101",
            source: "Delhi",
            destination: "Jaipur",
            totalSeats: 40,
            availableSeats: 25,
            fare: 800
        });

        await Bus.create({
            busName: "Orange Travels",
            busNumber: "DL102",
            source: "Delhi",
            destination: "Agra",
            totalSeats: 35,
            availableSeats: 15,
            fare: 600
        });

        console.log("Sample data inserted successfully.");
        process.exit();

    } catch (err) {
        console.log(err);
    }
};

insertData();