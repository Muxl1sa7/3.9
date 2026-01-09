
// 1-masala n ta elematdan tashkil topgan array va R butun son berilgan.array elementlariningorasidan R ga  yig'indisi eng yaqin bo'gan 2 ta qo'shni elementni  chiqaring

// function findClosestPair(arr, R) { 
//     let closestSum = Infinity;
//     let resultPair = [];
//     for (let i = 0; i < arr.length-1 ; i++) {
//         let sum = arr[i] + arr[i + 1];
//         let diff = Math.abs(sum - R);
//         if (diff < Math.abs(closestSum - R)) {
//             closestSum = sum;
//             resultPair = [arr[i], arr[i + 1]];
//         }
//     }
//     return resultPair;
// }
// console.log(findClosestPair([10, 22, 28, 29, 30, 40],54));

// 2-masala arraydagi har bir juft songa birinchi uchragan juft sonni qo'shib qaytaring qolgani o'zgarmasin

// function addFirstEven(arr) {
//     let firstEven = null;

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 === 0) {
//             firstEven = arr[i];
//             break;
//         }
//     }

//     if (firstEven === null) {
//         return arr;
//     }

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 === 0) {
//             arr[i] = arr[i] + firstEven;
//         }
//     }

//     return arr;
// }
// console.log(addFirstEven([1, 3, 4, 6, 7, 8])); 
// console.log(addFirstEven([1, 3, 5])); 


// 3-masala   arraydagi har bir toq songa ohirgi uchragan toq sonni qo'shib qaytaring 

// function addLastOdd(arr) {
//     let lastOdd = null;
//     let result = [];

//     for (let i = arr.length - 1; i >= 0; i--) {
//         if (arr[i] % 2 !== 0) {
//             lastOdd = arr[i];
//             break;
//         }
//     }

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 !== 0) {
//             result.push(arr[i] + lastOdd);
//         }
//     }

//     return result;
// }

// console.log(addLastOdd([2, 55, 2, 21, 44, 3]));


// 4-MASALA Arraydagi eng katta va eng kichik elementning ornini almashtiring
// function swapMinMax(arr) {
//     let min = arr[0];
//     let max = arr[0];
//     let minIndex = 0;
//     let maxIndex = 0;

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] < min) {
//             min = arr[i];
//             minIndex = i;
//         }
//         if (arr[i] > max) {
//             max = arr[i];
//             maxIndex = i;
//         }
//     }

//     let temp = arr[minIndex];
//     arr[minIndex] = arr[maxIndex];
//     arr[maxIndex] = temp;

//     return arr;
// }

// console.log(swapMinMax([23, 43, 12, 56, 64]));

// 5-MASALA       Arraydagi eng katta va eng kichik elementlar orasidagi barcha elementlarni 0 ga tenglang.
// Lekin eng katta va eng kichik elementning ozi ozgarmasin.

// function zeroBetweenMinMax(arr) {
//     let min = arr[0];
//     let max = arr[0];
//     let minIndex = 0;
//     let maxIndex = 0;

//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < min) {
//             min = arr[i];
//             minIndex = i;
//         }
//         if (arr[i] > max) {
//             max = arr[i];
//             maxIndex = i;
//         }
//     }

//     let start = Math.min(minIndex, maxIndex);
//     let end = Math.max(minIndex, maxIndex);


//     for (let i = start + 1; i < end; i++) {
//         arr[i] = 0;
//     }

//     return arr;
// }

// console.log(zeroBetweenMinMax([2, 54, 4, 11, 1, 34, 11]));



// 6-masala      Arraydagi eng katta va eng kichik elementlar orasidagi barcha elementlarni teskari tartibda joylashtiring.
// function reverseBetweenMinMax(arr) {
//     let min = arr[0];
//     let max = arr[0];
//     let minIndex = 0;
//     let maxIndex = 0;

//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < min) {
//             min = arr[i];
//             minIndex = i;
//         }
//         if (arr[i] > max) {
//             max = arr[i];
//             maxIndex = i;
//         }
//     }

//     let start = Math.min(minIndex, maxIndex);
//     let end = Math.max(minIndex, maxIndex);

//     let result = [];

//     for (let i = start + 1; i < end; i++) {
//         result.push(arr[i]);
//     }

//     return result.reverse();
// }

// console.log(reverseBetweenMinMax([2, 54, 4, 11, 1, 34, 11]));

// 7-masala  n ta elementdan iborat array va k butun son berilgan  (0 ≤ k < n) shu indexda turgan elementni o‘chiring
// function removeNumber(arr, k) {
//   arr.splice(k, 1);
//   return arr;
// }

// console.log(removeNumber([54, 23, 65, 12], 1));

// 8-masala

// function removeDublicate(arr) {
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== arr[i + 1]) {
//       result.push(arr[i]);
//     }
//   }

//   return result;
// }

// console.log(removeDublicate([12, 43, 43, 23, 23, 54, 12, 12, 23]));

// 9-masala  Array ichida 3 martadan KAM uchragan elementlarni o‘chirish kerak
// function removeLessThanThree(arr) {
//   let frequency = {};
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (frequency[arr[i]]) {
//       frequency[arr[i]] = frequency[arr[i]] + 1;
//     } else {
//       frequency[arr[i]] = 1;
//     }
//   }

//   for (let i = 0; i < arr.length; i++) {
//     if (frequency[arr[i]] >= 3) {
//       result.push(arr[i]);
//     }
//   }

//   return result;
// }

// console.log(removeLessThanThree([12, 23, 12, 54, 23, 12, 65, 23, 23, 54]));



// 10-masala   Array ichidagi ENG KO‘P TAKRORLANGAN elementni toping va qaytaring
// function mostFrequentElement(arr) {
//   let frequency = {};
//   let maxCount = 0;
//   let mostFrequent = null;
//     for (let i = 0; i < arr.length; i++) {
//     if (frequency[arr[i]]) {
//       frequency[arr[i]] = frequency[arr[i]] + 1;
//     }
//     else {
//       frequency[arr[i]] = 1;
//     }
//     if (frequency[arr[i]] > maxCount) {
//       maxCount = frequency[arr[i]];
//       mostFrequent = arr[i];
//     }
//     }
//     return mostFrequent;
// }

// console.log(mostFrequentElement([12, 23, 12, 54, 23, 12, 65, 23, 23, 54]));