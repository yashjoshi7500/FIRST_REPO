let a,b,c;
a=4;
b=4;
c=a+b;
console.log("additiion of two numbers is =",c);

let num=25;
if(num>0){
    console.log("number is positive");
}
else if(num<0){
    console.log("number is negative");
}
else{
    console.log("number is zero");
}

 let age =25;
 let result=age>=18?"you are eligible for vote":"you are not eligible for vote";
 console.log(result);
 

let score=prompt("Enter your number");
console.log(score);
let grade;
if(score>=90&&score<=100){
    grade="A";
}
else if (score>=70&&score<=89){
    grade="B";
}
else if (score>=60&&score<=69){
    grade="C";
}
else if (score>=50&&score<=59){
    grade="D";

}
else if (score>=0&&score<=49){
    grade="F";
}

console.log("your grade according to their marks ",grade);