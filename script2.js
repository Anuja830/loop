 /*1. Print numbers from 1 to 10
 Write a program to print numbers from 1 to 10 using a loop.

 for(let i =1;i<=10;i++){
    console.log(i);
 }*/

/*2. Print even numbers between 1 and 20
 Use a loop to print all even numbers from 1 to 20.

 for (let i=2;i<=20;i+=2){
   console.log(i);
 }*/

 /* 3. Sum of first N natural numbers
 Ask the user to enter a number N. Use a loop to calculate the sum from 1 to N.

  let N=prompt("Enter a number");
  let sum=0;
  for(let m=1; m<=N;m++){
     sum+=m;
  }
  console.log("sum =",sum);*/

   
 /*4. Print multiplication table of a number
 Ask the user to enter a number and print its table (e.g., 2 × 1 = 2 ... 2 × 10 = 20).

 let num =prompt("Enter a number");
 for(let i=1;i<=10;i++){
  console.log(`${num}*${i}=${num*i}`);
 }*/

 /* 5. Factorial of a number
 Ask the user to input a number and print its factorial using a loop.

 let num =prompt("Enter a number");
 let fact=1;
 for(let i=1;i<=num;i++){
 fact *=i;
 console.log("Factorial=",fact);
 }*/

 /* 6. Print numbers in reverse order from N to 1
 Ask the user to enter N and print numbers in reverse order from N to 1.

 let num =prompt("Enter a number");
 for(let i=num;i>=1;i--){
  console.log(i);
 }*/

/* 7. Count digits of a number
 Ask the user for a number and use a loop to count how many digits it has.

 let num =prompt("Enter a number");
 let count =0;
 for(let n=num;n>0;n=Math.floor(n/10)){
  count++;
 }

 console.log("Digit count=",count);*/

 /* 8. Find the sum of digits of a number
 Take a number as input and find the sum of its digits using a loop.

let num=12345;
let sum=0;
for(let n=num;n>0;n=Math.floor(n/10)){
  sum+=n%10;
}
console.log("Sum=",sum);*/

/*9. Check whether a number is prime
 Ask the user to input a number and check if it's a prime number using a loop.

 let num =prompt("Enter a number");
 let isPrime=true;
 if(num<2){
  isPrime=false;
 }else{
  for(let i=2;i<=Math.sqrt(num); i++){
    if (num%i===0){
      isPrime=false;
      break;
    }
  }
 }
 console.log(isPrime?"prime":"Not Prime");*/

 /*10. Fibonacci series up to N terms
 Print the first N terms of the Fibonacci series (0, 1, 1, 2, 3, 5...).*/

 let N=10;
 let a=0,b=1;
 console.log(a);
 console.log(b);
 for (let i=2; i<N;i++){
  let c=a+b;
  console.log(c);
  a=b;
  b=c;
 }