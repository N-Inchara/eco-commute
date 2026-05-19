const mongoose = require('mongoose');
const User = require('./models/UserModel');

mongoose.connect('mongodb://127.0.0.1:27017/ecocommute');

const seedData = [];
for (let i = 1; i <= 50; i++) {
  const empId = `EMP${i.toString().padStart(3, '0')}`;
  seedData.push({
    name: `Employee ${i}`,
    email: `employee${i}@ecocommute.com`,
    empId: empId,
    department: i % 2 === 0 ? 'Engineering' : 'Sales',
    area: 'Tumkur',
    shift: '9 AM - 6 PM',
    transportMode: 'Bus'
  });
}

const seedDB = async () => {
  try {
    await User.deleteMany({});
    await User.insertMany(seedData);
    console.log('50 Employees Seeded');
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
};

seedDB();
