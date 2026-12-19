// greet: () => {
//   console.log("Xin chào, mình là " + this.name);
// }
// this không trỏ đến object person, vì vậy this.name nhận giá trị undefined

// greetLater: function () {
//   setTimeout(function () {
//     console.log("Xin chào, mình là " + this.name);
//   }, 1000);
// }
// greetLater: khi gọi bằng person.greetLater(), thì this trỏ đến person.
// setTimeout(function () {}): Callback là hàm thông thường, có this riêng.
// Khi callback được thực thi, nó không còn được gọi thông qua person, nên this không trỏ đến person.
// this thường trỏ đến window trong trường hợp callback này. window.name thường là chuỗi rỗng.

const person = {
  name: "Minh",

  greet: function () {
    console.log("Xin chào, mình là " + this.name);
  },

  greetLater: function () {
    setTimeout(() => {
      console.log("Xin chào, mình là " + this.name);
    }, 1000);
  },
};

person.greet();
person.greetLater();
