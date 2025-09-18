//Створіть об'єкт "bankAccount" з властивостями "ownerName", "accountNumber", "balance". Додайте до об'єкту метод "deposit", який дозволяє додавати гроші на рахунок, та метод "withdraw", який дозволяє знімати гроші з рахунку. Використайте cofirm() щоб поповнити рахунок або отримати готівку та prompt() щоб дізнатися сумму. Після проведення операції виводити повідомлення про залишок на рахунку. 

const bankAccount = {
  ownerName: "Іван Петренко",
  accountNumber: "UA123456789",
  balance: 1000,
  deposit: function(amount) {
    this.balance += amount;
    // alert("Рахунок поповнено на " + amount + " грн. Залишок: " + this.balance + " грн.");
    alert(`Рахунок поповнено на ${amount} грн. Залишок: ${this.balance} грн.`);
  },
  withdraw: function(amount) {
    if (amount > this.balance) {
      alert(`Недостатньо коштів на рахунку!`);
    } else {
      this.balance -= amount;
      alert(`Знято ${amount} грн. Залишок: ${this.balance} грн.`);
    }
  }
};
if (confirm(`Бажаєте поповнити рахунок?`)) {
  let sum = parseFloat(prompt(`Введіть суму для поповнення:`));
  if (!isNaN(sum) && sum > 0) {
    bankAccount.deposit(sum);
  } else {
    alert(`Ви ввели некоректну суму.`);
  }
} else if (confirm(`Бажаєте зняти гроші?`)) {
  let sum2 = parseFloat(prompt(`Введіть суму для зняття:`));
  if (!isNaN(sum2) && sum2 > 0) {
    bankAccount.withdraw(sum2);
  } else {
    alert(`Ви ввели некоректну суму.`);
  }
} else {
  alert(`Залишок на рахунку: ${bankAccount.balance} грн.`);
}





//Створіть об'єкт "weather" з властивостями "temperature", "humidity", "windSpeed". Додайте до об'єкту метод, який повертає "true", якщо температура нижче 0 градусів Цельсія, та "false", якщо температура вище або рівна 0 градусів Цельсія. Температуру потрібно отримати з prompt(). Якщо метод повернув "true" вивести повідомлення “температура нижче 0 градусів Цельсія” і навпаки

const weather = {
  temperature: 0,
  humidity: 50,
  windSpeed: 10,
  isBelowZero: function() {
    return this.temperature < 0;
  }
};
let tempInput = parseFloat(prompt(`Введіть температуру (°C):`));
if (!isNaN(tempInput)) {
  weather.temperature = tempInput;
  if (weather.isBelowZero()) {
    alert(`Температура нижче 0 градусів Цельсія`);
  } else {
    alert(`Температура вище або рівна 0 градусів Цельсія`);
  }
} else {
  alert(`Ви ввели некоректне значення температури`);
}









//Створіть об’єкт "user", який буде мати властивості "name", "email", "password". Додайте метод "login", який буде перевіряти правильність введеного email та password. 

const user = {
  name: "Nikita Pro",
  email: "Nik@gmail.com",
  password: "12345",
  login: function() {
    let inputEmail = prompt(`Введіть ваш email:`);
    let inputPassword = prompt(`Введіть ваш пароль:`);
    if (inputEmail === this.email && inputPassword === this.password) {
      alert(`Вхід успішний!`);
    } else {
      alert(`Неправильний email або пароль!`);
    }
  }
};
user.login();










//Створіть об'єкт "movie" з властивостями "title", "director", "year", "rating". Додайте до об'єкту метод, який повертає "true", якщо рейтинг фільму вище 8, та "false", якщо рейтинг фільму 8 або нижче. Вивести значення властивостей в консоль. 

const movie = {
  title: `Inception`,
  director: `Christopher Nolan`,
  year: 2010,
  rating: 8.8,
  isHighRating: function() {
    return this.rating > 8;
  }
};
console.log(`Назва фільму: ${movie.title}`);
console.log(`Режисер: ${movie.director}`);
console.log(`Рік випуску: ${movie.year}`);
console.log(`Рейтинг: ${movie.rating}`);
if (movie.isHighRating()) {
  console.log(`Рейтинг фільму вище 8`);
} else {
  console.log(`Рейтинг фільму 8 або нижче`);
}















