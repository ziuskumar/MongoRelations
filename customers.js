import mongoose from "mongoose";
const { Schema } = mongoose;

main().then(() => {
    console.log("Connection success");
}).catch(() => console.log("No connection"));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/RelationDB2");
}

const orderSchema = new Schema({
    item : String,
    price: Number,
});

const customerSchema = new Schema({
    name: String,
    orders: [
        {
            type: Schema.Types.ObjectId,
            ref: "Order",
        },
    ],
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

const findCustomer = async () => {
    // let cust1 = new Customer({
    //     name: "rahul Kumar",
    // });

    // let order1 = await Order.findOne({item : "Chips"});
    // let order2 = await Order.findOne({item: "Chocolate"});

    // cust1.orders.push(order1);
    // cust1.orders.push(order2);

    let result = await Customer.find({}).populate("orders");
    console.log(result);

    // let result = await cust1.save();
    // console.log(result); 
}
findCustomer();
// const addOrders = async () => {
//     let res = await Order.insertMany(
//         {item :"Samosa" , price: 13},
//          {item :"Chips" , price: 10},
//         {item :"Chocolate" , price: 40}
//     );
//     console.log(res);
// }

// addOrders();
//////////////////////////////////////////////////////////////////////////////////////////////////
// const OrderSchema = new Schema({
//     item: String,
//     price: Number,
// });

// const CustomerSchema = new Schema({
//     name: String,
//     orders: [
//         {
//             type: Schema.Types.ObjectId,
//             ref: "Order"
//         }
//     ]
// });

// const Order = mongoose.model("Order", OrderSchema);
// const Customer = mongoose.model("Customer", CustomerSchema);

// const addCustomer = async () => {
//     let cust1 = new Customer({
//         name: "Zius",
//     });

//     let order1 = await Order.findOne({ item: "Chicken" });
//     let order2 = await Order.findOne({ item: "Fish" });

//     cust1.orders.push(order1);
//     cust1.orders.push(order2);

//     let result = await cust1.save();
//     console.log(result);
// };

// // addCustomer();

// const addOrder = async () => {
//     let res = await Order.insertMany([
//         { item: "Chicken", price: 200 },
//         { item: "Fish", price: 300 },
//         { item: "Mutton", price: 400 },
//     ]);
//     console.log(res);
// };

// const findCustomer = async () => {
//     let result = await Customer.find({}).populate("orders");
//     console.log(result[0]);
// };

// Usage instructions:
// Step 1: Uncomment addOrder() to create orders first
// Step 2: Uncomment addCustomer() to create customer with orders
// Step 3: Uncomment findCustomer() to see customer with populated orders

// addOrder();
// addCustomer();
// findCustomer(); 