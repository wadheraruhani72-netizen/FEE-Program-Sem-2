// let name= "Ruhani";
// let subject= "JavaScript";

// console.log("student name:", name);
// console.log("subject:", subject);

// let marks= 90;
// let percentage=85.5;

// console.log("percentage:", percentage);
// console.log("marks:", marks);

// let isPassed= true;
// console.log("is student Passed?:", isPassed);
// let result;
// console.log("result:", result);

// let attendence= null;
// console.log("attendence:", attendence);

// let student={
//     name: "Ruhani",
//     rollNo: 2510990357,
//     course: "B.tech",
//     isPresent: true

// };
// console.log(student);
// console.log("student name:", student.name);

// let subjects=["Maths", "Science", "English", "JavaScript"];
// console.log("subjects:", subjects);
// console.log("first subject:", subjects[0]);

// let id = Symbol("student id");
// console.log("student id:", id);

// let bigNumber = BigInt(123456789012345678901234567890);
// console.log("big number:", bigNumber);

// let value = 10;
// console.log(typeof value); 



// if(document.getElementById("pwd").value=="Admin"){
//     document.getElementById("msg").innerHTML="wrong Password.Attempts left:" +(3-attempts);
// }else{
//     document.getElementsByid("msg").innerHTML="Account Locked";
// }

// let a = 20; 
// console.log(a);


// Sum(10,20)
// {
//     console.
// }

// const gfg=()=>{
//     console.log("HI");
// }
// gfg();

// const square = x => x*x;
// console.log(square(4));

// const greet = function(name){
//     return `Hello, ${name}!`;

// };
// console.log(greet("ichha my sweetheart"));

// let geeks={
//     name:"RUHANI",
//     printFunc: function(){
//         console.log("Hello, I am " + this.name);
//     }

// }
// geeks.printFunc();

// function greet()
// {
//     console.log("Hello, World!");
// }
// const greetExp=function {
//     console.log("Hellof");
// };
// greet();
// greetExp();

// function greet(name) {
//     console.log("Hello, ", name);
// }

// greet("Computer Science");
// greet();

// function student(details){
//     console.log("Student Name:", details.name);
//     console.log("Student Roll No:", details.roll);
//     console.log("Student Course:", details.course);
// }
// student({name: "Ruhani", roll: 2510990357, course: "B.tech"});

// function greet(name,msg="Good Morning"){
//     console.log(msg + " " + name);
// }
// greet("Ruhani");
// greet("Ruhani", "Welcome");

// function add(){
//     let sum = 0;
//     for (let i=0; i<arguments.length; i++){
//         sum += arguments[i];
//     }
//     return sum;
// }

// console.log(add(10,20,30));

// function add(...numbers){
//     let sum = 0;
//     for (let num of numbers){
//         sum += num;
//     }
//     return sum;
// }
// console.log(add(5,10,15,20));

// function update(val){
//     val = 50;
// }
// let x = 10;
// update(x);
// console.log(x); 

// function updateArray(arr){
//     arr.push(4);
// }
// let nums=[1,2,3];
// updateArray(nums);
// console.log(nums);

// function factorial(n){
//     if (n===1){
//         return 1;
//     }
//     return n*factorial(n-1);
// }
// console.log(factorial(5))

// function greet(name, callback){
//     console.log("Hello, " + name);
//     callback();
// }
// function sayBye(){
//     console.log("Goodbye!");
// }
// greet("hello jiii", sayBye); 



// function outer(){
//     let count = 0;
//     function inner(){
//         count++;
//         console.log("Count:", count);
//     }
//     return inner;
// }
// let counter = outer();
// counter();
// counter();
// counter();  

// function counter(){
//     let count = 0;
//     return{
//         increment: function(){
//             count++;
//             console.log("Count:", count);
//         },
//         decrement: function(){
//             count--;
//             console.log("Count:", count);
//         } };


//     }
//     let c=counter();
//     c.increment();
//     c.increment();
//     c.decrement();
//     console.log(c.count); 

// function greetFactory(greeting){
//     return function(name){
//         console.log(greeting + ", " + name);
//     };
// }
// let sayHello = greetFactory("Hello");
// let sayHi = greetFactory("Hi");
// sayHello("Ruhani");
// sayHi("Ruhani"); 

// function createmultiplier(multiplier){
//     return function(number){    
//         return number*multiplier;
//     };
// }
// let double= createmultiplier(2);
// let triple= createmultiplier(3);
// console.log(double(5)); 
// console.log(triple(5));
        
// let numbers = [1,2,3,4,5];
// let squares = numbers.map(num => num*num);
// console.log(squares);

// let names = ["Ruhani", "aashi", "ichha", "kabir", "parth",
// "ishita"];
// let upperNames = names.map(name => name.toUpperCase());
// console.log(upperNames);

// let numbers = [1,2,3,4,5];
// let evenNumbers = numbers.filter(num => num%2 === 0);
// console.log(evenNumbers);

// let marks=[35, 42, 28, 50, 31];
// let passedMarks = marks.filter(mark => mark >= 40);
// console.log(passedMarks); 


// let students = [
//     {name: "Ruhani", marks: 60},
//     {name: "aashi", marks: 70},
//     {name: "ichha", marks: 70},
//     {name: "kabir", marks: 50}, 
//     {name: "parth", marks: 50},
//     {name: "ishita", marks: 42}
// ];
// let topstudents = students.filter(student => student.marks >= 40);`
// console.log(topstudents); `

// setTimeout(function(){
//     console.log ("Hello after 3 sec");
// },3000);

// setTimeout(()=>{
//     console.log("Welcome Ichha! Happy Ramadann");
// },2000);

// let timer = setTimeout(()=>{
//     console.log("Hello, World!");
// }, 2000);

// clearTimeout(timer);
// let numbers=[1,2,3,4];

// let sum=numbers.reduce(function(total, num){
//     return total + num;
// }, 0);
// console.log(sum); 

// let numbers=[1,2,3,4];
// let product = numbers.reduce((total, num) => { return total * num; }, 1);
// console.log(product);

// let students = {};
// let prop="age";
// students[prop]=22;
// console.log(students);

// let keyname="marks";
// let student={
//     name: "Ruhani",
//     [keyname]: 90
// };
// console.log(student);

// let student=[
//     {name: "Ruhani", marks: 75},
//     {name: "aashi", marks: 75},
//     {name: "ichha", marks: 75},
//     {name: "kabir", marks: 100},
//     {name: "parth", marks: 100},
//     {name: "ishita", marks: 100} 

// ];
// console.log(student[0].name);  
// student[1].marks=75;   
// student[2].grade=80;
// delete student[0].marks;
// console.log(student); 

// let numbers=[10,20,30];
// let [a,b,c]=numbers;
// console.log(a); 
// console.log(b); 
// console.log(c); 

// let[x, ,z]=[1,2,3];
// console.log(x);
// console.log(z);

// let firstName="Ruhani";
// let lastName="wadhera";
// [firstName, lastName]=[lastName, firstName];
// console.log("first name:", firstName);
// console.log("last name:", lastName);

// let person={name: "Ruhani", age: 19, city: "Delhi"};
// let {name, age}=person;
// console.log(name);
// console.log(age);  

// let student={
//     name: "Ruhani",
//     marks: 90
// };

// let{name:studentName, marks:score}=student;
// console.log( studentName);
// console.log(score);   


// const marks={
//     section1:{alpha: 15, beta: 16},
//     section2:{alpha: 14, beta: 17}
// };

// const{section1:{alpha: alpha1, beta: beta1}}=marks;

// console.log("alpha1:", alpha1);
// console.log("beta1:", beta1); 


// let student={
//     name: "Ruhani",
//     address: {
//         city: "Delhi",
//         pincode: 110001
//     }
// };
// let{address:{city, pincode}}=student;
// console.log("city:", city);
// console.log("pincode:", pincode);

// let student={
//     name: "Ruhani",
//     marks: 90,
//     age:25
// };
// let{name,...rest}=student;
// console.log("name:", name);
// console.log("rest:", rest); 

// let obj={
//     name: "Ruhani",
//     age: 19};
//     let jsonstring= JSON.stringify(obj);
//     console.log("JSON string:", jsonstring);

// let jsonData='{"name": "Ruhani", "age": 19}';
// let obj= JSON.parse(jsonData);
// console.log(obj.name);
// console.log(obj.age);

// let arr=[10,20,30];
// console.log(arr.length);

// let arr=[1,2,3];
// console.log(arr.toString()); 

// let arr=["A","B","C"];
// console.log(arr.join("-"));

// let arr=[10,20,30];
// console.log(arr.at(1));
// console.log(arr.at(-1));

// let arr=[1,2,3,4,5];
// arr.pop();
// console.log(arr);

// let arr=[1,2,3];
// arr.push(4);
// console.log(arr);

// let arr=[3,4,5];
// arr.unshift(2);
// console.log(arr); 

// let arr=[1,2];
// console.log(Array.isArray(arr));

// let arr=[1,2,3,4,5];
// delete arr[2];
// console.log(arr);

// let a=[1,2];
// let b=[3,4];
// console.log(a.concat(b));

// let arr=[1,2,3,4,5];
// arr.copyWithin(0,3);
// console.log(arr);

// let arr=[1,[2,3],[4]];
// console.log(arr.flat());

// let arr=[1,2,3,4,5];    
// console.log(arr.slice(1,4));

// let arr=[1,2,3,4,5];
// arr.splice(2,1);
// console.log(arr);

// let arr=[1,2,3,4,5];
// let newArr=arr.slice(1,1);
// console.log(newArr);

// let arr=[10,20,30,20];
// console.log(arr.indexOf(20));


// let arr=[10,25,30];
// let result=arr.find(num => num > 20);
// console.log(result);

// let arr=[10,25,30];
// let result=arr.findLast(x=>x>20);
// console.log(result);

// let arr=[10,25,30];
// let result=arr.findLastIndex(x=>x>50);
// console.log(result);

// let arr = ["banana","apple","grape"];
// arr.sort();
// console.log(arr);

// let arr=["Ruhani","Parth","Aashi"];
// arr.reverse();
// console.log(arr);

// let students=[
//     {name: "Ruhani", marks: 90},
//     {name: "aashi", marks: 100},
//     {name: "ichha", marks: 80},
// ];
// students.sort((a,b) => a.name.localeCompare(b.name));
// console.log(students);

// let arr=[10,25,30];
// arr.sort((a,b) => b-a);
// console.log(arr);

//  Array.sort((a,b) => b-a );
//  console.log(arr); 

// let arr=[1,2,3,4,5];
// arr.sort(() => 0.5 - Math.random());
// console.log(arr); 

// console.log(Math.min(10,20,5));
// let arr=[10,20,5];
// console.log(Math.min(...arr));

// console.log(Math.max(10,20,5));
// let arr=[10,20,5];
// console.log(Math.max(...arr)); 

// function myMin(arr){
//     let min=arr[0];
//     for(let i=1; i<arr.length; i++){
//         if(arr[i]<min){
//             min=arr[i];
//         }
//     }   
//     return min;
// }
// console.log(myMin([10,20,5]));

// let arr=[1,2,3,4,5];
// let result=arr.flatMap(num => [num, num*2]);
// console.log(result); 
 
// let arr=['A','B','C'];
// let result=arr.reduce((acc,x)=> acc + x);
// console.log(result);

// let arr=[10,25,30];
// console.log(arr.every(num => num > 5));

// let arr=[10,25,30];
// console.log(arr.some(num => num > 20));

// let arr=["A","B","C"];
// for(let key of arr.keys()){
//     console.log(key);
// }

// let arr=["A","B","C"];
// for(let[i,val] of arr.entries()){
//     console.log(i,val);
// }

// let arr=[1,2,3];
// let newArr=arr.with(1,99);
// console.log(newArr);
 
// let arr=[1,2,3];
// arr.push(4);
// console.log(arr.length);

let obj={a:1, b:2};
let res=Object.v alues(obj);
console.log(res);