// საშინაო დავალება - ლექცია 4

// 1. split და ინდექსები

// split-ით გადააქციეთ მასივად და დაბეჭდეთ:
// - typeof მასივის
// - პირველი სახელი
// - ბოლო სახელი (length-ის გამოყენებით, ისე რომ სახელების რაოდენობის შეცვლაზე არ დამოკიდებული იყოს)
// - მეორე სახელის პირველი ასო
// - სახელების რაოდენობა

let students = "nika luka mariami giorgi";
let splittedSTR = students.split(" ");
console.log(typeof splittedSTR);
console.log(splittedSTR[0]);
console.log(splittedSTR[splittedSTR.length - 1]);
console.log(splittedSTR[1][0]);
console.log(splittedSTR.length);

// 2. destructuring

// split და destructuring-ით ამოიღეთ name, surname, profession, city
// და დაბეჭდეთ: "nino beridze, frontend, ცხოვრობს kutaisi-ში"

let info = "nino beridze frontend kutaisi";
const [name, surname, profession, city] = info.split(" ");
console.log(`${name} ${surname}, ${profession}, ცხოვრობს ${city}-ში`);

// 3. replace და replaceAll

// - replace-ით შეცვალეთ "cats" "dogs"-ით და დაბეჭდეთ
// - replaceAll-ით შეცვალეთ ყველა "cats" "dogs"-ით და დაბეჭდეთ
// - ერთი წინადადებით დაწერეთ კომენტარში, რა განსხვავებაა

let text = "I like cats. cats are cute. cats are funny.";
let changedText = text.replace("cats", "dogs");
console.log(changedText);
let changedText2 = text.replaceAll("cats", "dogs");
console.log(changedText2);

// replace მხოლოდ პირველს ანაცვლებს, replaceAll ყველას.

// replaceAll-ით ტირეები ჰარით ჩაანაცვლეთ: "555 12 34 56"

let phone = "555-12-34-56";
let changedPhone = phone.replaceAll("-", " ");
console.log(changedPhone);

// 4. includes

// includes-ით შეამოწმეთ, არის თუ არა ელფოსტაში "@".
// თუ არის დაბეჭდეთ "ელფოსტა სწორია", თუ არა - "ელფოსტა არასწორია".
// შეცვალეთ email "nikagmail.com"-ით და ნახეთ, რომ მეორე ვარიანტიც მუშაობს.

let email1 = "nika@gmail.com";
let email2 = "nikagmail.com";

function isValidEmail(email) {
  let isValid = email.includes("@");
  console.log(isValid ? "ელფოსტა სწორია" : "ელფოსტა არასწორია");
}

isValidEmail(email1);
isValidEmail(email2);

// ჯერ ფურცელზე დაწერეთ, მერე გაუშვით:
console.log("Hello".includes("hello")); // false
// რატომ?
// includes case-sensitive არის

// 5. სამმაგი ოპერატორი (ternary)

// გამოიყენეთ ternary: თუ score >= 51, დაბეჭდეთ "ჩააბარა", თუ არა - "ვერ ჩააბარა".
// მერე იგივე გააკეთეთ if/else-ით და შეადარეთ.

let score = 55;

console.log(score >= 51 ? "ჩააბარა" : "ვერ ჩააბარა");

if (score >= 51) {
  console.log("ჩააბარა");
} else {
  console.log("ვერ ჩააბარა");
}

// ternary ოპერატორით ჯობია ამ შემთხვევაში უფრო მარტივია

// 6. ტოკენის ამოღება

// split-ით ამოიღეთ მხოლოდ ტოკენი (abc123xyz) და დაბეჭდეთ.
// მერე პირიქით, template literal-ით ააწყვეთ ისევ "Bearer abc123xyz".

let response = "Bearer abc123xyz";
let [type, token] = response.split(" ");
console.log(token);
console.log(`${type} ${token}`);

// 7. იწინასწარმეტყველე, მერე გაუშვი
// კომენტარში ახსენით, რატომ შეიცვალა მასივი, მაგრამ სტრინგი არა.

let word = "hello";
word[0] = "J";
console.log(word);
// დაიბეჭდება ისევ "hello", სტრინგი პრიმიტიულია და მუტაციას ვერ ვახდენთ, რადგან პრიმიტიული ცვლადი პირდაპირ მნიშვნელობით ინახება.
// მისი მისამართი ოპერატიულ მეხსიერებაში არ ვიცით, ამიტომ ბრჭყალების შიგნით ვერ შევდივართ.

let arr = [1, 2, 3];
arr[0] = "a";
console.log(arr);
// დაიბეჭდება ['a', 2, 3]. მასივი/ობიექტი არაპრიმიტიულია და მასზე მუტაციის მოხდენა შეგვიძლია, რადგან ცვლადში ინახება მისამართი, reference.

let mixed = ["nika", 18, null, undefined, {}];
console.log(mixed.length); // 5
console.log(mixed[1]); // 18
console.log(mixed[10]); // undefined
console.log(typeof mixed); // "object"

// 8. push, pop, shift, unshift

// თანმიმდევრობით გააკეთეთ და ყოველი ნაბიჯის შემდეგ დაბეჭდეთ queue:
// - push-ით ბოლოში დაამატეთ "mariami"
// - unshift-ით თავში დაამატეთ "giorgi"
// - pop-ით ბოლო ელემენტი ამოიღეთ და დაბეჭდეთ ის, რაც ამოიღეთ
// - shift-ით პირველი ელემენტი ამოიღეთ და დაბეჭდეთ ის, რაც ამოიღეთ

// ჯერ ფურცელზე დაწერეთ, როგორი იქნება queue ყოველი ნაბიჯის შემდეგ.

let queue = ["nika", "luka"];

queue.push("mariami");
console.log(queue); // ["nika", "luka", "mariami"];

queue.unshift("giorgi");
console.log(queue); // ["giorgi", "nika", "luka", "mariami"];

let deletedPop = queue.pop();
console.log(queue); // ["giorgi", "nika", "luka"];
console.log(deletedPop); // "mariami"

let deletedShift = queue.shift();
console.log(queue); // ["nika", "luka"];
console.log(deletedShift); // "giorgi"

// 9. ბონუსი: ყველაფერი ერთად

// trim, split და destructuring-ით ამოიღეთ სახელი და გვარი.
// მერე charAt/[0] და toUpperCase-ით დაბეჭდეთ ინიციალები: "N.B."
// და სრული სახელი სწორი ფორმით: "Nika Bakradze"
// (თითოეული სიტყვის პირველი ასო დიდი, დანარჩენი პატარა)

let input = "   nika bakradze   ";
let [firstName, lastName] = input.trim().split(" ");
let initials = `${firstName[0].toUpperCase()}.${lastName.charAt(0).toUpperCase()}.`;
console.log(initials);

let formattedFN = firstName[0].toUpperCase() + firstName.slice(1).toLocaleLowerCase();
let formattedLN = lastName[0].toUpperCase() + lastName.slice(1).toLocaleLowerCase();
console.log(formattedFN + " " + formattedLN);
