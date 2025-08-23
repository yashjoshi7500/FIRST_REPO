let a,b,c;
a=4;
b=4;
c=a+b;
console.log("additiion of two numbers is =",c);
//conditional statement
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
//ternary operator
 let age =25;
 let result=age>=18?"you are eligible for vote":"you are not eligible for vote";
 console.log(result);
 /*write a code which can give grades to students acccording to their scores:
 90-100,A
 70-89,B
 60-69,C
 50-59,D
 0-49,F
 */
let score=85;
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