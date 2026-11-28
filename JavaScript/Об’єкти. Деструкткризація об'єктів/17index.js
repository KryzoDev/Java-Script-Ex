
// // Напишіть функцію, яка приймає об'єкт, що містить інформацію про студента (ім'я, прізвище, оцінки за три предмети) та використовує деструктуризацію для повернення середньої оцінки студента.
// const student = {
//     name: 'Bruce',
//     surname: 'Lee',
//     grades: [4, 5, 3]
//   };
//   function calculateAverageGrade({grades}){
//     let sum = 0;
//     for (const item of grades){
//         sum += item;




//     }
//     return sum / grades.length;





//   }





 
//   console.log(calculateAverageGrade(student));


//  1 DZ
const user = {
  name: 'Mango',
  age: 20,
  hobby: 'html',
  premium: true,
};

user.mood = 'happy';
user.hobby = 'skydiving';
user.premium = false;

for (const key of Object.keys(user)) {
  console.log(`${key}: ${user[key]}`);
}

//  2 
function countProps(obj) {
  const keys = Object.keys(obj); 
  const { length } = keys;
  return length;
}

console.log(countProps({ name: 'Mango', age: 2 })); 
console.log(countProps({ mail: 'poly@mail.com', isOnline: true, score: 500 })); 

// 3 
function findBestEmployee(employees) {
  let bestEmployee = { name: '', tasks: 0 }; 

  for (const [name, tasks] of Object.entries(employees)) {
    if (tasks > bestEmployee.tasks) {
      bestEmployee = { name, tasks }; 
    }
  }

  return bestEmployee.name;
}

console.log(
  findBestEmployee({
    ann: 29,
    david: 35,
    helen: 1,
    lorence: 99,
  })
); 

//  4 
function countTotalSalary(employees) {
  let total = 0;

  for (const { salary } of Object.values(employees).map(value => ({ salary: value }))) {
    total += salary;
  }

  return total;
}

 

//  5 
const products = [
  { name: 'Радар', price: 1300, quantity: 4 },
  { name: 'Сканер', price: 2700, quantity: 3 },
  { name: 'Дроїд', price: 400, quantity: 7 },
  { name: 'Захват', price: 1200, quantity: 2 },
];

function getAllPropValues(arr, prop) {
  const values = [];

  for (const product of arr) {
    if (prop in product) {
      const { [prop]: value } = product; 
      values.push(value);
    }
  }

  return values;
}

console.log(getAllPropValues(products, 'name')); 
console.log(getAllPropValues(products, 'quantity')); 
console.log(getAllPropValues(products, 'category')); 

//  6 
function calculateTotalPrice(allProducts, productName) {
  let total = 0;

  for (const { name, price, quantity } of allProducts) {
    if (name === productName) {
      total += price * quantity;
    }
  }

  return total;
}

console.log(calculateTotalPrice(products, 'Радар')); 
console.log(calculateTotalPrice(products, 'Дроїд')); 
console.log(calculateTotalPrice(products, 'Захват')); 

//  2  інтернет-банк 
const Transaction = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
};

const account = {
  balance: 0,
  transactions: [],
  nextId: 1,

  createTransaction(amount, type) {
    return {
      id: this.nextId++,
      type,
      amount,
    };
  },

  deposit(amount) {
    this.balance += amount;
    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
    this.transactions.push(transaction);
  },

  withdraw(amount) {
    if (amount > this.balance) {
      console.log(
        `Зняття ${amount} неможливо, недостатньо коштів! Поточний баланс: ${this.balance}`
      );
      return;
    }

    this.balance -= amount;
    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
    this.transactions.push(transaction);
  },

  getBalance() {
    return this.balance;
  },

  getTransactionDetails(id) {
    for (const transaction of this.transactions) {
      const { id: transactionId } = transaction; 
      if (transactionId === id) {
        return transaction;
      }
    }
    return null; 
  },

  getTransactionTotal(type) {
    let total = 0;

    for (const { type: transactionType, amount } of this.transactions) {
      if (transactionType === type) {
        total += amount;
      }
    }

    return total;
  },
};


account.deposit(500);
account.withdraw(200);
account.deposit(300);
account.withdraw(1000); 

console.log('Баланс:', account.getBalance()); 
console.log('Транзакція #2:', account.getTransactionDetails(2));
console.log('Всього поповнено:', account.getTransactionTotal(Transaction.DEPOSIT)); 
console.log('Всього знято:', account.getTransactionTotal(Transaction.WITHDRAW)); 