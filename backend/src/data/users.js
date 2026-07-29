const bcrypt = require("bcryptjs");

const users = [
    {
        id: "1",
        username: "ownershubhang",
        email: "shubhang@esteticanow.com",
        password: bcrypt.hashSync("shubhang123", 10),
        name: "Shubhang",
        role: "owner",
    },
    {
        id: "2",
        username: "ownerkranthi",
        email: "kranthi@esteticanow.com",
        password: "kranthi123",
        name: "Kranthi",
        role: "owner",
    },
    {
        id: "3",
        username: "ownerrishita",
        email: "rishita@esteticanow.com",
        password: "rishita123",
        name: "Rishita",
        role: "owner",
    },
    {
        id: "4",
        username: "manager",
        email: "manager@esteticanow.com",
        password: "manager123",
        name: "Manager",
        role: "manager",
    },
    {
        id: "5",
        phone: "9490654019",
        name: "Shubhang",
        role: "employee",
        specialization: "Hair Stylist"
    }
];

module.exports = users;