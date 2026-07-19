const express = require('express');
const routerBus = require('./routes/busRoutes');
// const routerBooking = require('./routes/bookingRoutes');
// const routerPayment =  require('./routes/paymentRoutes');
const routerUser =  require('./routes/userRoutes');
const db = require('./utils/db-connection');

const app = express();
app.use(express.json());
app.use("/user",routerUser);
app.use("/bus",routerBus);
// app.use("/payment",routerPayment);
// app.use("/booking",routerBooking);


const userModel = require('./models/user');
const busModel= require('./models/buses');
const bookingModel = require('./models/bookings');
const paymentModel =  require('./models/payments');
db.sync({force:true}).then(()=>{app.listen(4000,()=>{
           console.log("Server is connected to port 4000");
})
}).catch((err)=>{
console.log(err);
});