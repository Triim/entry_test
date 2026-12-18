/* Independent Classic bank, from CLASSIC_ASSESSMENT_SPEC.md. */
(function(root){
const tasks=[
  {
    "id": "M1",
    "title": "Growing storage",
    "prompt": "A computer records how much storage a collection of images uses. The storage increases by the same amount for every new image. How much storage will 75 images use (in MB)?\n\n| Images | MB |\n|---:|---:|\n|10|24|\n|20|44|\n|30|64|\n|40|84|",
    "code": null,
    "section": "Mathematics",
    "difficulty": "easy",
    "solution": "Storage = 2n + 4, so 154 MB.",
    "answer": 154,
    "format": "number"
  },
  {
    "id": "L1",
    "title": "Symbol machine",
    "prompt": "A machine changes sequences of symbols: ABC → BCA; XYZW → YZWX; 12345 → 23451. What is the output for PQRSTU?",
    "code": null,
    "section": "Logic & Patterns",
    "difficulty": "easy",
    "solution": "Move the first symbol to the end: QRSTUP.",
    "answer": "QRSTUP",
    "format": "text"
  },
  {
    "id": "A1",
    "title": "Keep the largest",
    "prompt": "A machine processes numbers from left to right. It starts with a stored value of 0. If the next number is greater than the stored value, replace the stored value with that number; otherwise do nothing. Input: 3, 8, 2, 11, 6, 9. How many times does the stored value change?",
    "code": null,
    "section": "Programming without Syntax",
    "difficulty": "easy",
    "solution": "The stored value changes to 3, 8, then 11: three changes.",
    "answer": 3,
    "format": "number"
  },
  {
    "id": "P1",
    "title": "Processing a measurement",
    "prompt": "What does this program print?",
    "code": "x = 7\ny = 4\nif x > y:\n    x = x - y\nprint(x + y)",
    "section": "Python Programming",
    "difficulty": "easy",
    "solution": "x becomes 3; x + y is 7.",
    "answer": 7,
    "format": "number"
  },
  {
    "id": "M2",
    "title": "Choosing a location",
    "prompt": "Four locations are being considered for a delivery station. The table shows distances to three customers. Choose the location where the distance to the farthest customer is as small as possible.\n\n| Location | Customer 1 | Customer 2 | Customer 3 |\n|---|---:|---:|---:|\n| A | 2 | 4 | 9 |\n| B | 5 | 5 | 6 |\n| C | 3 | 7 | 4 |\n| D | 7 | 2 | 5 |",
    "code": null,
    "section": "Mathematics",
    "difficulty": "easy",
    "solution": "The farthest distances are 9, 6, 7, 7. Choose B.",
    "answer": "B",
    "format": "choice",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ]
  },
  {
    "id": "L2",
    "title": "Two groups",
    "prompt": "Objects are divided into two groups according to the same rule. Group A: (2,5), (4,1), (3,4), (6,3). Group B: (3,3), (2,2), (4,6), (5,1). Select all new objects that belong to Group A: (7,2), (3,5), (8,3), (4,4), (1,6).",
    "code": null,
    "section": "Logic & Patterns",
    "difficulty": "easy",
    "solution": "The sums are odd: (7,2), (8,3), (1,6).",
    "answer": [
      "(7,2)",
      "(8,3)",
      "(1,6)"
    ],
    "format": "multi",
    "options": [
      "(7,2)",
      "(3,5)",
      "(8,3)",
      "(4,4)",
      "(1,6)"
    ]
  },
  {
    "id": "A2",
    "title": "Image instructions",
    "prompt": "REVERSE reverses a row; REMOVE FIRST removes its first symbol; DUPLICATE appends a copy of the entire row. Starting with ABC, which sequence produces BABA?",
    "code": null,
    "section": "Programming without Syntax",
    "difficulty": "easy",
    "solution": "CBA → BA → BABA.",
    "answer": "REVERSE → REMOVE FIRST → DUPLICATE",
    "format": "choice",
    "options": [
      "REVERSE → REMOVE FIRST → DUPLICATE",
      "REMOVE FIRST → REVERSE → DUPLICATE",
      "DUPLICATE → REVERSE → REMOVE FIRST",
      "REVERSE → DUPLICATE → REMOVE FIRST"
    ]
  },
  {
    "id": "P2",
    "title": "Count the values",
    "prompt": "What does this program print?",
    "code": "values = [3, 8, 5, 12, 7]\ncount = 0\nfor x in values:\n    if x > 5:\n        count = count + 1\nprint(count)",
    "section": "Python Programming",
    "difficulty": "easy",
    "solution": "8, 12 and 7 exceed 5: 3.",
    "answer": 3,
    "format": "number"
  },
  {
    "id": "M3",
    "title": "Robot codes",
    "prompt": "A robot uses codes of four digits (0, 1 or 2). A code may start with zero. A valid code contains exactly two zeros, at least one 2, and no adjacent zeros. How many valid codes exist?",
    "code": null,
    "section": "Mathematics",
    "difficulty": "medium",
    "solution": "There are three nonadjacent pairs of zero positions and three fillings (12,21,22): 9.",
    "answer": 9,
    "format": "number"
  },
  {
    "id": "L3",
    "title": "Hidden operation",
    "prompt": "A machine takes two positive integers. Observations: (2,3) → 8; (3,2) → 9; (4,1) → 8; (2,5) → 12; (5,3) → 20. Which rule matches every observation?",
    "code": null,
    "section": "Logic & Patterns",
    "difficulty": "medium",
    "solution": "Multiply the inputs, then add the first.",
    "answer": "Multiply the two numbers and add the first.",
    "format": "choice",
    "options": [
      "Multiply the two numbers and add the first.",
      "Multiply the two numbers and add the second.",
      "Add the numbers and multiply the result by the first.",
      "Double the sum of the numbers."
    ]
  },
  {
    "id": "A3",
    "title": "Broken counter",
    "prompt": "A machine should count numbers greater than 10. It starts with counter = 0. For each number greater than 10 it sets counter = 1. After processing the entire list it returns counter. Which change fixes the algorithm? Also choose a list for which the original algorithm returns the wrong count.",
    "code": null,
    "section": "Programming without Syntax",
    "difficulty": "medium",
    "solution": "Increment counter; [12,15,2] should return 2 but returns 1.",
    "answer": [
      1,
      2
    ],
    "format": "counter",
    "options": [
      "Start counter at 1.",
      "Increase counter by 1 instead of setting it to 1.",
      "Return counter after every number.",
      "Count numbers greater than or equal to 10 instead."
    ]
  },
  {
    "id": "P3",
    "title": "Average of selected values",
    "prompt": "Complete the two missing expressions so that the program prints the average of all positive numbers. The list always contains at least one positive number.",
    "code": "values = [-2, 4, 0, 8, -3, 6]\ntotal = 0\ncount = 0\nfor x in values:\n    if x > 0:\n        total = total + x\n        count = ___\nprint(___)",
    "section": "Python Programming",
    "difficulty": "medium",
    "solution": "Increase count by one each time; divide total by count.",
    "answer": null,
    "format": "average",
    "starter": [
      "",
      ""
    ]
  },
  {
    "id": "M4",
    "title": "The sensor",
    "prompt": "A sensor checks 100 packages: 20 damaged and 80 undamaged. It raises an alarm for 15 damaged and 10 undamaged packages. You randomly select one package that raised an alarm. What is the probability it is actually damaged?",
    "code": null,
    "section": "Mathematics",
    "difficulty": "medium",
    "solution": "15 of the 25 alarmed packages are damaged: 60%.",
    "answer": "60%",
    "format": "choice",
    "options": [
      "15%",
      "25%",
      "60%",
      "75%"
    ]
  },
  {
    "id": "L4",
    "title": "One more experiment",
    "prompt": "A machine returns YES or NO. Its rule is exactly one of: A divisible by 2; B divisible by 3; C greater than 10; D divisible by 6. It returns YES for 12 and NO for 5. Which pair of additional inputs always identifies its rule?",
    "code": null,
    "section": "Logic & Patterns",
    "difficulty": "medium",
    "solution": "14 and 15 produce signatures YN, NY, YY, NN for A,B,C,D.",
    "answer": "(14,15)",
    "format": "choice",
    "options": [
      "(14,15)",
      "(4,8)",
      "(6,9)",
      "(12,18)"
    ]
  },
  {
    "id": "A4",
    "title": "Find the matching pair",
    "prompt": "Determine whether a list contains two equal numbers. Which algorithms always work, regardless of order? Select all that apply. Lists can be empty or contain one number; in those cases there is no matching pair.",
    "code": null,
    "section": "Programming without Syntax",
    "difficulty": "medium",
    "solution": "Sorting then comparing neighbours and comparing every later pair both work for all lists.",
    "answer": [
      "Sort the list, then compare neighbouring numbers.",
      "Compare every number with all numbers after it."
    ],
    "format": "multi",
    "options": [
      "Compare each number only with its immediate neighbour.",
      "Sort the list, then compare neighbouring numbers.",
      "Compare every number with all numbers after it.",
      "Compare the first number with every other number."
    ]
  },
  {
    "id": "P4",
    "title": "Longest streak",
    "prompt": "This function should return the length of the longest consecutive run of ones. Which replacement for `best = current` fixes it? Also enter the original function’s output for [1,1,0,1].",
    "code": "def longest_streak(values):\n    current = 0\n    best = 0\n    for x in values:\n        if x == 1:\n            current = current + 1\n        else:\n            current = 0\n        best = current\n    return best",
    "section": "Python Programming",
    "difficulty": "medium",
    "solution": "Keep the largest current value seen. The original returns 1 on [1,1,0,1].",
    "answer": [
      1,
      1
    ],
    "format": "streak",
    "options": [
      "best = best + current",
      "if current > best: best = current",
      "if current < best: best = current",
      "best = best + 1"
    ]
  },
  {
    "id": "M5",
    "title": "Limited resources",
    "prompt": "You have 10 units of time and 10 units of memory. Each job consumes the resources shown and earns points. You may repeat any job. What is the maximum total points?\n\n| Job | Time | Memory | Points |\n|---|---:|---:|---:|\n| A | 2 | 3 | 5 |\n| B | 3 | 2 | 6 |\n| C | 4 | 4 | 9 |",
    "code": null,
    "section": "Mathematics",
    "difficulty": "hard",
    "solution": "Two A and two B use 10 of each resource and earn 22 points.",
    "answer": 22,
    "format": "number"
  },
  {
    "id": "L5",
    "title": "Unknown devices",
    "prompt": "Four devices A, B, C, D each perform a different operation: add 1, multiply by 2, subtract 1, multiply by 3. Start with 2, use A then B → 9. Start with 3, use B then C → 8. Start with 4, use D then A → 9. Starting with 5, use C then A then D. What is the result?",
    "code": null,
    "section": "Logic & Patterns",
    "difficulty": "hard",
    "solution": "A adds 1; B multiplies by 3; C subtracts 1; D doubles. 5 → 4 → 5 → 10.",
    "answer": 10,
    "format": "number"
  },
  {
    "id": "A5",
    "title": "Secret number",
    "prompt": "A machine contains a secret integer from 1 to 100 inclusive. You may ask questions of the form “Is the secret number greater than X?” It always answers truthfully. What is the smallest number of questions that guarantees identification, even in the worst case?",
    "code": null,
    "section": "Programming without Syntax",
    "difficulty": "hard",
    "solution": "Six yes/no answers distinguish at most 64 values; seven suffice for 100.",
    "answer": 7,
    "format": "number"
  },
  {
    "id": "P5",
    "title": "Moving measurements",
    "prompt": "Write a function returning how many times a value is greater than the value immediately before it. Example: count_increases([3,5,2,4,4,7]) returns 3.",
    "code": "def count_increases(values):\n    # Your code here",
    "section": "Python Programming",
    "difficulty": "hard",
    "solution": "Compare each value with its predecessor, starting at index 1.",
    "answer": null,
    "format": "python",
    "starter": "def count_increases(values):\n    # Your code here"
  }
];
const sections=['Mathematics','Logic & Patterns','Programming without Syntax','Python Programming'];
function validate(t,a){
 if(a==null||a===''||String(a).trim()==='')return false;
 if(['python','average'].includes(t.format))return false; // async behavioural grading at final submission only
 if(t.format==='multi')return Array.isArray(a)&&a.length===t.answer.length&&new Set(a).size===a.length&&a.every(x=>t.answer.includes(x));
 if(['counter','streak'].includes(t.format))return Array.isArray(a)&&a.length===2&&a.every((x,i)=>x!==''&&x!=null&&Number(x)===t.answer[i]);
 if(t.format==='number')return ['string','number'].includes(typeof a)&&Number.isFinite(Number(a))&&Number(a)===t.answer;
 return String(a).trim()===t.answer;
}
const api={tasks,sections,validate};if(typeof module!=='undefined')module.exports=api;else root.ClassicAssessment=api;
})(globalThis);
