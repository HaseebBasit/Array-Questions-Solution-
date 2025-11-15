// Question no 1
var _MixedArray=[true,'hello',50,'Pakistan',undefined];
console.log(_MixedArray);

// Question no 2
var mobileNetworks=['Jazz','Telenor','Zong','Ufone','Rox'];
console.log(mobileNetworks);

// Question no 3
var educationQualifications=[ 'SSC', 'HSC', 'BCS', 'BS', 'BCOM', 'MS',
'M. Phil.', 'PhD'];
console.log(educationQualifications);

// Question no 4
var arr=[];
arr[0]=['Avengers:Age of Ultron'];
arr[1]=['Spectre'];
arr[2]=['Jurrasic World'];
arr[3]=['Inside Out'];

console.log('Top Cartoons of 2015:');
console.log('1)'+arr[0]);
console.log('2)'+arr[1]);
console.log('3)'+arr[2]);
console.log('4)'+arr[3]);
console.log('Length of the array:'+arr.length);

// Question no 5
console.log('Favourite Car');
var car=['Audi','Volvo','Ford','Lamborghini'];
console.log(car);

var arr=[];
arr [0]= "First Index of array: 0";
arr [1]="Car at first index of the array: Audi";
arr [2]="Last index of the array: 3";
arr [3]="Car at last index of the array: Lamborghini"
console.log(arr [0]);
console.log(arr [1]);
console.log(arr [2]);
console.log(arr [3]);

// Question no 6
var studentName=['Haseeb','Taha','Kamran'];
var marksArr=[320,230,480];
totalmarks=500;
console.log('Score of'+' '+studentName[0]+' '+'is'+' '+marksArr[0]+'.'+'Percentage:'+' '+marksArr[0]*100/totalmarks+'%.');
console.log('Score of'+' '+studentName[1]+' '+'is'+' '+marksArr[1]+'.'+'Percentage:'+' '+marksArr[1]*100/totalmarks+'%.');
console.log('Score of'+' '+studentName[2]+' '+'is'+' '+marksArr[2]+'.'+'Percentage:'+' '+marksArr[2]*100/totalmarks+'%.');

// Question no 7
var colorName=['blue', 'white', 'black'];
console.log(colorName);
// Part (a):
var _Question1=prompt("what color you wants to add to the beginning");
colorName.unshift(_Question1);
console.log(colorName);
// Part (b):
var _Question2=prompt("what color you wants to add to the end");
colorName.push(_Question2)
console.log(colorName);
// Part (c):
var _Question3=prompt("Enter any Color do you want to add at the beginning");
var _Question4=prompt("Enter another Color do you want to add at the beginning");
colorName.unshift(_Question3);
colorName.unshift(_Question4);
console.log(colorName);
// Part (d):
colorName.shift(_Question1);
console.log(colorName);
// Part (e):
colorName.pop(_Question2);
console.log(colorName);
// Part (f):
var colorName=['blue', 'white', 'black'];
console.log(colorName);
var _Question5=prompt('On which Index you want to add color');
var _Question6=prompt('Which color you want to add');
var _color=prompt('blue', 'white', 'black');
colorName.unshift(_color);
console.log(colorName);
// Part (g):
var colorName=['blue', 'white', 'black'];
console.log(colorName);
var _Question7=prompt('which index you wants to delete color ');
var _Question8=prompt('How many colors you want to delete');
colorName.shift(colorName[0,1,2])||colorName.pop(colorName[0,1,2]);
console.log(colorName);

// Question no 8
var scoreCard=[320,230,480,120];
console.log('Scores of Students:',scoreCard);
console.log('Ordered Scores of Students:',scoreCard.sort())

// Question no 9
 var fruits = ['strawberry', 'apple', 'orange', 'banana'];
 console.log("Fruits Name:",fruits);
 console.log("Ordered Fruits List",fruits.sort());

//  Question no 10
var citiesArr = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
console.log("Cities List");
console.log(citiesArr);
arr = [];
arr [0] = "Karachi";
arr [1] = "Lahore";
arr [2] = "Islamabad";

console.log("SelectedCities:", citiesArr.splice(3,4));

// Question no 11

var arr = ["This", "is", "my", "Cat"];
console.log("Array:",arr);
var string = "This is my Cat";
console.log("String:",string);

// Question no 12
var equipment=['Keyboard','Mouse','Monitor','Printer'];
console.log('devices'+equipment);
console.log('Out');
console.log(equipment[0]);
console.log('Out');
console.log(equipment[1]);
console.log('Out');
console.log(equipment[2]);
console.log('Out');
console.log(equipment[3]);

// Question no 13
var equipment= ['Keyboard', 'mouse', 'monitor', 'printer'];
console.log('devices'+equipment);
console.log('Out');
console.log(equipment[3]);
console.log('Out');
console.log(equipment[2]);
console.log('Out');
console.log(equipment[1]);
console.log('Out');
console.log(equipment[0]);

// Question no 14
var matrix1=[0,1,2,3];
var matrix2=[1,0,1,2];
var matrix3=[2,1,0,1];
var mainMatrix=[matrix1,matrix2,matrix3];
console.log(mainMatrix);

// Question no 15
var arr = ['john', 'smith', 'andrew', 'ahmed'];
console.log('First Element:'+arr[0]);
console.log('First Element:'+arr[3]);

// Question no 16
var textArr= ['John', 'Smith', 'Andrew', 'ahmed'];
console.log(textArr.length=0);

// Question no 17
var inputarr=['Haseeb','Pakistan','Karachi','China'];
var input=prompt('Enter any input');
if(inputarr.includes(input)){
    console.log('Input Exists');
}
else{
    console.log('Input does not Exist');
}

// Question no 18
var animalsAAr =['Dog', 'Cat', 'Donkey', 'Monkey', 'Snake'];
var addoneArr = 'Zebra';
var addtwoArr = 'Dinosour';

animalsAAr.splice(2, 0, addoneArr);
animalsAAr.splice(3, 0,  addtwoArr);
console.log(animalsAAr);

// Question no 19

var string= 'wow';
var inputUser=prompt('Enter Text');
if (inputUser.includes(string)){

    console.log('Its A Palindrome');
}

else {
    console.log('Not A Palindrome');   
}

var string =['w','o','w'];
console.log('Ascending:'+ string);
console.log('Descending:'+ string.reverse());

// Question no 20

var elementArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log('Last Element Index Number is', elementArr.length-1);

// Question no 21

var urlArr= 'file:///E:/Array%20Questions/index.html';
var parts=urlArr.split('/');
var keyword =parts[parts.length-1];
console.log('Expected Output:', keyword);

// Question no 22

var x = [
    ['Jack', 24],
    ['Sara', 23],
    ['Peter', 24]
]

console.log('Expected Output:', x[2][1]);



