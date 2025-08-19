const mongoose = require('mongoose');
const { Schema } = mongoose;

main()
  .then(() => console.log("connection successful"))
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const orderSchema = new Schema({
    item: String,
    price: Number,
});

const customerSchema = new Schema({
    name: String,
    orders: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Order'  // Reference to Order model
        },
    ],
});

const Order = mongoose.model('Order', orderSchema);
const Customer = mongoose.model('Customer', customerSchema);

// const addOrder = async () => {
//    let result =  await Order.insertMany([
//     {item: "Laptop", price: 1000}, 
//     {item: "Phone", price: 500},
//     {item: "Tablet", price: 300}
// ]);
//     console.log(result);
// };
// addOrder();


const addCustomer = async () => {
    let cust1 = new Customer({
        name: "Alice",
    });

    let order1 = await Order.findOne({ item: "Laptop" });
    let order2 = await Order.findOne({ item: "Phone" });

    cust1.orders.push(order1._id);
    cust1.orders.push(order2._id);

    let result = await cust1.save();0
    console.log(result);
};
addCustomer();

// Function to add a new customer with an order                       
// const findCustomer = async () => {
//     let customer = await Customer.find({}).populate('orders');
//     console.log(result[0]);
// };

// const addCustomerWithOrder = async () => {
//     let newCustomer = new Customer({
//         name: "John Doe",
//     });
// }

