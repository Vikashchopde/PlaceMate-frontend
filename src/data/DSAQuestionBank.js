const dsaQuestions = {
  arrays: [
    {
      question: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
      example: [
        { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "nums[0] + nums[1] == 9" },
        { input: "nums = [3,2,4], target = 6", output: "[1,2]", explanation: "nums[1] + nums[2] == 6" }
      ],
      company: ["Microsoft", "TCS", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Find the maximum subarray sum (Kadane’s Algorithm).",
      example: [
        { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "Subarray [4,-1,2,1] has the maximum sum = 6" }
      ],
      company: ["Deloitte", "Wipro", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Rotate an array to the right by k steps.",
      example: [
        { input: "nums = [1,2,3,4,5,6,7], k = 3", output: "[5,6,7,1,2,3,4]", explanation: "Array rotated by 3 steps to the right." }
      ],
      company: ["Accenture", "Cognizant"],
      difficulty: "Medium"
    },
    {
      question: "Find the duplicate number in an array containing n+1 integers where each integer is between 1 and n.",
      example: [
        { input: "nums = [1,3,4,2,2]", output: "2", explanation: "2 appears twice." }
      ],
      company: ["TCS", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Merge two sorted arrays without using extra space.",
      example: [
        { input: "nums1 = [1,2,3,0,0,0], m=3, nums2 = [2,5,6], n=3", output: "[1,2,2,3,5,6]", explanation: "After merging, nums1 becomes sorted." }
      ],
      company: ["Infosys", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Move all zeros to the end of an array while maintaining the relative order of non-zero elements.",
      example: [
        { input: "nums = [0,1,0,3,12]", output: "[1,3,12,0,0]", explanation: "Non-zero numbers keep their order." }
      ],
      company: ["TCS", "Mindtree"],
      difficulty: "Easy"
    },
    {
      question: "Find the majority element in an array (appears more than n/2 times).",
      example: [
        { input: "nums = [3,2,3]", output: "3", explanation: "3 appears more than n/2 times." }
      ],
      company: ["Microsoft", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Find the missing number in an array of size n containing numbers from 0 to n.",
      example: [
        { input: "nums = [3,0,1]", output: "2", explanation: "2 is the missing number." }
      ],
      company: ["Capgemini", "Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Search an element in a rotated sorted array.",
      example: [
        { input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4", explanation: "Element 0 found at index 4." }
      ],
      company: ["Amazon", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Find the intersection of two arrays.",
      example: [
        { input: "nums1 = [1,2,2,1], nums2 = [2,2]", output: "[2]", explanation: "Common elements are 2." }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Easy"
    },

    // ✅ 10 done, ab next 30 add kar raha hu

    {
      question: "Find the union of two arrays.",
      example: [
        { input: "arr1 = [1,2,3], arr2 = [2,3,4]", output: "[1,2,3,4]", explanation: "Union contains unique elements." }
      ],
      company: ["Wipro", "Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Find the first missing positive integer.",
      example: [
        { input: "nums = [1,2,0]", output: "3", explanation: "First missing positive is 3." }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Hard"
    },
    {
      question: "Sort colors (Dutch National Flag problem).",
      example: [
        { input: "nums = [2,0,2,1,1,0]", output: "[0,0,1,1,2,2]", explanation: "Array sorted into 0s,1s,2s." }
      ],
      company: ["Infosys", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Find the maximum product subarray.",
      example: [
        { input: "nums = [2,3,-2,4]", output: "6", explanation: "Subarray [2,3] gives max product 6." }
      ],
      company: ["Microsoft", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Find the longest consecutive sequence.",
      example: [
        { input: "nums = [100,4,200,1,3,2]", output: "4", explanation: "Longest consecutive sequence is [1,2,3,4]." }
      ],
      company: ["Deloitte", "Amazon"],
      difficulty: "Medium"
    },
    {
      question: "Best time to buy and sell stock.",
      example: [
        { input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy on day 2, sell on day 5." }
      ],
      company: ["Microsoft", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Trapping rain water problem.",
      example: [
        { input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6", explanation: "6 units of rainwater trapped." }
      ],
      company: ["Amazon", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Find all triplets that sum to zero (3Sum).",
      example: [
        { input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]", explanation: "Triplets that sum to 0." }
      ],
      company: ["Microsoft", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Find if an array contains duplicate within k distance.",
      example: [
        { input: "nums = [1,2,3,1], k = 3", output: "true", explanation: "nums[0] and nums[3] are duplicates within distance 3." }
      ],
      company: ["Capgemini", "Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Find maximum profit with at most two stock transactions.",
      example: [
        { input: "prices = [3,3,5,0,0,3,1,4]", output: "6", explanation: "Two transactions give max profit." }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Hard"
    },

    // ✅ 20 done, ab next 20 aur add kar raha hu

    {
      question: "Find minimum size subarray with sum >= target.",
      example: [
        { input: "target = 7, nums = [2,3,1,2,4,3]", output: "2", explanation: "Subarray [4,3] has sum 7." }
      ],
      company: ["Deloitte", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Find missing and repeating number in an array of 1..n.",
      example: [
        { input: "nums = [4,3,6,2,1,1]", output: "Missing=5, Repeating=1", explanation: "5 missing, 1 repeating." }
      ],
      company: ["Infosys", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Find peak element in an array.",
      example: [
        { input: "nums = [1,2,3,1]", output: "2", explanation: "nums[2] = 3 is a peak element." }
      ],
      company: ["Wipro", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Find maximum circular subarray sum.",
      example: [
        { input: "nums = [1,-2,3,-2]", output: "3", explanation: "Maximum circular sum is 3." }
      ],
      company: ["Accenture", "Amazon"],
      difficulty: "Medium"
    },
    {
      question: "Find next permutation of an array.",
      example: [
        { input: "nums = [1,2,3]", output: "[1,3,2]", explanation: "Next lexicographical permutation." }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Check if array is monotonic.",
      example: [
        { input: "nums = [1,2,2,3]", output: "true", explanation: "Array is non-decreasing." }
      ],
      company: ["TCS", "Mindtree"],
      difficulty: "Easy"
    },
    {
      question: "Find maximum product of three numbers.",
      example: [
        { input: "nums = [1,2,3,4]", output: "24", explanation: "Product of 2,3,4 = 24." }
      ],
      company: ["Accenture", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Find equilibrium index in an array.",
      example: [
        { input: "nums = [-7,1,5,2,-4,3,0]", output: "3", explanation: "Index 3 is equilibrium point." }
      ],
      company: ["Infosys", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Rearrange array in alternating positive and negative numbers.",
      example: [
        { input: "nums = [1,2,3,-4,-1,4]", output: "[1,-4,2,-1,3,4]", explanation: "Alternate pos/neg arrangement." }
      ],
      company: ["Deloitte", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Find subarray with given sum.",
      example: [
        { input: "nums = [1,4,20,3,10,5], sum=33", output: "[2,4]", explanation: "Subarray [20,3,10] has sum 33." }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Find pair with given difference.",
      example: [
        { input: "nums = [5,20,3,2,5,80], diff=78", output: "true", explanation: "Pair (2,80) has diff 78." }
      ],
      company: ["Mindtree", "Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Find maximum index difference j-i such that arr[j] > arr[i].",
      example: [
        { input: "nums = [34,8,10,3,2,80,30,33,1]", output: "6", explanation: "Max index diff is 6." }
      ],
      company: ["Microsoft", "Wipro"],
      difficulty: "Hard"
    },
    {
      question: "Find number of subarrays with sum equal to k.",
      example: [
        { input: "nums = [1,1,1], k = 2", output: "2", explanation: "Subarrays [0,1] and [1,2]." }
      ],
      company: ["Amazon", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Find minimum number of jumps to reach end of array.",
      example: [
        { input: "nums = [2,3,1,1,4]", output: "2", explanation: "Minimum jumps = 2." }
      ],
      company: ["TCS", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Find leaders in an array.",
      example: [
        { input: "nums = [16,17,4,3,5,2]", output: "[17,5,2]", explanation: "Elements greater than all right side." }
      ],
      company: ["Infosys", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Find count of smaller elements on right side.",
      example: [
        { input: "nums = [12,1,2,3,0,11,4]", output: "[6,1,1,1,0,1,0]", explanation: "Count smaller elements on right." }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Hard"
    },
    {
      question: "Find maximum difference between two elements arr[j]-arr[i] such that j>i.",
      example: [
        { input: "nums = [2,3,10,6,4,8,1]", output: "8", explanation: "10-2 = 8 is max difference." }
      ],
      company: ["Accenture", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Find maximum sum increasing subsequence.",
      example: [
        { input: "nums = [1,101,2,3,100,4,5]", output: "106", explanation: "Subsequence [1,2,3,100] gives sum 106." }
      ],
      company: ["Infosys", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Find largest subarray with 0 sum.",
      example: [
        { input: "nums = [15,-2,2,-8,1,7,10,23]", output: "5", explanation: "Longest subarray is length 5." }
      ],
      company: ["Deloitte", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Find first element occurring k times.",
      example: [
        { input: "nums = [1,7,4,3,4,8,7], k=2", output: "7", explanation: "7 occurs twice first." }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Easy"
    }
  ],
  strings: [
    {
      question: "Reverse a string without using extra space.",
    example: [
        { input: "s = 'hello'", output: "'olleh'", explanation: "Reversed string." }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Check if two strings are anagrams.",
      example: [
        { input: "s = 'anagram', t = 'nagaram'", output: "true", explanation: "Both have same characters." }
      ],
      company: ["Deloitte", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Find the first non-repeating character in a string.",
      example: [
        { input: "s = 'leetcode'", output: "0", explanation: "Character 'l' is first non-repeating." }
      ],
      company: ["Microsoft", "Capgemini"],
      difficulty: "Easy"
    },
    {
      question: "Check if a string is palindrome.",
      example: [
        { input: "s = 'racecar'", output: "true", explanation: "racecar reads same forward and backward." }
      ],
      company: ["Mindtree", "Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Longest palindrome substring in a string.",
      example: [
        { input: "s = 'babad'", output: "'bab' or 'aba'", explanation: "Both are longest palindromes." }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Implement strstr() to find first occurrence of substring.",
      example: [
        { input: "haystack = 'hello', needle = 'll'", output: "2", explanation: "Substring found at index 2." }
      ],
      company: ["TCS", "Capgemini"],
      difficulty: "Easy"
    },
    {
      question: "Count number of palindromic substrings.",
      example: [
        { input: "s = 'aaa'", output: "6", explanation: "Palindromes: 'a','a','a','aa','aa','aaa'." }
      ],
      company: ["Amazon", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Longest common prefix among an array of strings.",
      example: [
        { input: "strs = ['flower','flow','flight']", output: "'fl'", explanation: "Common prefix is 'fl'." }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Group anagrams from a list of words.",
      example: [
        { input: "['eat','tea','tan','ate','nat','bat']", output: "[['eat','tea','ate'],['tan','nat'],['bat']]", explanation: "Grouped anagrams." }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Check if a string is a rotation of another string.",
      example: [
        { input: "s1 = 'waterbottle', s2 = 'erbottlewat'", output: "true", explanation: "s2 is rotation of s1." }
      ],
      company: ["Wipro", "Mindtree"],
      difficulty: "Medium"
    },

    // ✅ 10 done, next 30

    {
      question: "Convert a Roman numeral to integer.",
      example: [
        { input: "s = 'MCMXCIV'", output: "1994", explanation: "M=1000, CM=900, XC=90, IV=4." }
      ],
      company: ["TCS", "Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Convert integer to Roman numeral.",
      example: [
        { input: "num = 58", output: "'LVIII'", explanation: "L=50, V=5, III=3." }
      ],
      company: ["Capgemini", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Check if valid parentheses sequence.",
      example: [
        { input: "s = '()[]{}'", output: "true", explanation: "Balanced parentheses." }
      ],
      company: ["Microsoft", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Generate all valid parentheses combinations for n pairs.",
      example: [
        { input: "n = 3", output: "['((()))','(()())','(())()','()(())','()()()']", explanation: "All valid combinations." }
      ],
      company: ["Amazon", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Check if string has all unique characters.",
      example: [
        { input: "s = 'leetcode'", output: "false", explanation: "'e' repeats." }
      ],
      company: ["Infosys", "Mindtree"],
      difficulty: "Easy"
    },
    {
      question: "Find the longest substring without repeating characters.",
      example: [
        { input: "s = 'abcabcbb'", output: "3", explanation: "Longest substring is 'abc'." }
      ],
      company: ["Microsoft", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Minimum window substring containing all characters of t.",
      example: [
        { input: "s = 'ADOBECODEBANC', t = 'ABC'", output: "'BANC'", explanation: "Smallest window containing A,B,C." }
      ],
      company: ["Amazon", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Check if two strings are isomorphic.",
      example: [
        { input: "s = 'egg', t = 'add'", output: "true", explanation: "Mapping: e→a, g→d." }
      ],
      company: ["Wipro", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Check if two strings are subsequence.",
      example: [
        { input: "s = 'abc', t = 'ahbgdc'", output: "true", explanation: "abc is subsequence of ahbgdc." }
      ],
      company: ["Microsoft", "TCS"],
      difficulty: "Easy"
    },
    {
      question: "Find edit distance (Levenshtein distance) between two strings.",
      example: [
        { input: "word1 = 'horse', word2 = 'ros'", output: "3", explanation: "Transform horse → ros in 3 steps." }
      ],
      company: ["Amazon", "Deloitte"],
      difficulty: "Hard"
    },

    // ✅ 20 done, next 20

    {
      question: "Check if a string is valid shuffle of two other strings.",
      example: [
        { input: "s1='XY', s2='12', s3='1XY2'", output: "true", explanation: "S3 is valid shuffle." }
      ],
      company: ["Infosys", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Check if a string is pangram.",
      example: [
        { input: "s = 'the quick brown fox jumps over lazy dog'", output: "true", explanation: "Contains all alphabets." }
      ],
      company: ["Mindtree", "TCS"],
      difficulty: "Easy"
    },
    {
      question: "Find smallest window containing all unique characters of string.",
      example: [
        { input: "s = 'aabcbcdbca'", output: "'dbca'", explanation: "Smallest substring with all distinct chars." }
      ],
      company: ["Capgemini", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Print all permutations of a string.",
      example: [
        { input: "s = 'ABC'", output: "['ABC','ACB','BAC','BCA','CAB','CBA']", explanation: "All permutations." }
      ],
      company: ["Microsoft", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Longest repeating subsequence in string.",
      example: [
        { input: "s = 'aab'", output: "1", explanation: "Longest repeating subsequence is 'a'." }
      ],
      company: ["Infosys", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Minimum characters to add in front to make string palindrome.",
      example: [
        { input: "s = 'AACECAAAA'", output: "2", explanation: "Add 'AA' in front." }
      ],
      company: ["Deloitte", "Mindtree"],
      difficulty: "Hard"
    },
    {
      question: "Check if string can be palindrome by rearranging characters.",
      example: [
        { input: "s = 'civic'", output: "true", explanation: "Already palindrome." }
      ],
      company: ["TCS", "Capgemini"],
      difficulty: "Easy"
    },
    {
      question: "Find lexicographically next greater string.",
      example: [
        { input: "s = 'abdc'", output: "'acbd'", explanation: "Next greater permutation of string." }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Hard"
    },
    {
      question: "Longest substring with at most k distinct characters.",
      example: [
        { input: "s = 'eceba', k = 2", output: "3", explanation: "Substring 'ece' has 2 distinct chars." }
      ],
      company: ["Wipro", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Check if two strings are scrambled versions of each other.",
      example: [
        { input: "s1 = 'great', s2 = 'rgeat'", output: "true", explanation: "Scrambled structure matches." }
      ],
      company: ["Amazon", "Microsoft"],
      difficulty: "Hard"
    },

    {
      question: "Implement atoi() string to integer.",
      example: [
        { input: "s = '42'", output: "42", explanation: "String converted to integer." }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Find longest duplicate substring in a string.",
      example: [
        { input: "s = 'banana'", output: "'ana'", explanation: "Longest duplicate substring is 'ana'." }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Hard"
    },
    {
      question: "Check if string follows pattern.",
      example: [
        { input: "pattern = 'abba', s = 'dog cat cat dog'", output: "true", explanation: "Pattern matches words." }
      ],
      company: ["Capgemini", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Decode an encoded string like '3[a2[c]]'.",
      example: [
        { input: "s = '3[a2[c]]'", output: "'accaccacc'", explanation: "Decoded properly." }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Check if one string is rotation of another using substring.",
      example: [
        { input: "s1 = 'abcde', s2 = 'cdeab'", output: "true", explanation: "s2 is rotation of s1." }
      ],
      company: ["TCS", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Zigzag string conversion.",
      example: [
        { input: "s = 'PAYPALISHIRING', numRows = 3", output: "'PAHNAPLSIIGYIR'", explanation: "Zigzag traversal." }
      ],
      company: ["Amazon", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Check if two strings are rotations of each other using queue.",
      example: [
        { input: "s1 = 'abcd', s2 = 'cdab'", output: "true", explanation: "Rotation check via queue." }
      ],
      company: ["Infosys", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Find smallest substring containing another string’s permutation.",
      example: [
        { input: "s1 = 'ab', s2 = 'eidbaooo'", output: "true", explanation: "Permutation 'ba' exists in s2." }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Check if string can be segmented into dictionary words.",
      example: [
        { input: "s = 'leetcode', wordDict = ['leet','code']", output: "true", explanation: "Segmented into leet+code." }
      ],
      company: ["Amazon", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Find count of words in a string.",
      example: [
        { input: "s = 'Hello World'", output: "2", explanation: "Two words separated by space." }
      ],
      company: ["TCS", "Wipro"],
      difficulty: "Easy"
    }
  ],
  "linked-list": [
    {
      question: "Reverse a singly linked list.",
      example: [
        { input: "1 -> 2 -> 3 -> 4 -> 5", output: "5 -> 4 -> 3 -> 2 -> 1", explanation: "Linked list reversed." }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Detect a cycle in a linked list.",
      example: [
        { input: "head = [3,2,0,-4], pos = 1", output: "true", explanation: "Cycle exists at node index 1." }
      ],
      company: ["Wipro", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Merge two sorted linked lists into one sorted list.",
      example: [
        { input: "l1 = [1,2,4], l2 = [1,3,4]", output: "[1,1,2,3,4,4]", explanation: "Merged into sorted list." }
      ],
      company: ["Capgemini", "Microsoft"],
      difficulty: "Easy"
    },
    {
      question: "Find the middle of a linked list.",
      example: [
        { input: "head = [1,2,3,4,5]", output: "3", explanation: "Middle node is 3." }
      ],
      company: ["TCS", "Mindtree"],
      difficulty: "Easy"
    },
    {
      question: "Remove nth node from end of list.",
      example: [
        { input: "head = [1,2,3,4,5], n = 2", output: "[1,2,3,5]", explanation: "Removed 2nd node from end." }
      ],
      company: ["Deloitte", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Check if a linked list is palindrome.",
      example: [
        { input: "head = [1,2,2,1]", output: "true", explanation: "List reads same forward and backward." }
      ],
      company: ["Wipro", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Detect intersection point of two linked lists.",
      example: [
        { input: "A = [4,1,8,4,5], B = [5,6,1,8,4,5]", output: "8", explanation: "Lists intersect at node 8." }
      ],
      company: ["Amazon", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Flatten a multilevel doubly linked list.",
      example: [
        { input: "1 - 2 - 3, with child list [4,5]", output: "1-2-3-4-5", explanation: "Flattened correctly." }
      ],
      company: ["Deloitte", "Capgemini"],
      difficulty: "Hard"
    },
    {
      question: "Rotate linked list by k positions.",
      example: [
        { input: "head = [1,2,3,4,5], k = 2", output: "[4,5,1,2,3]", explanation: "List rotated by 2 steps." }
      ],
      company: ["TCS", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Partition a linked list around a value x.",
      example: [
        { input: "head = [1,4,3,2,5,2], x = 3", output: "[1,2,2,4,3,5]", explanation: "Nodes <3 come before nodes >=3." }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Medium"
    },

    {
      question: "Sort a linked list in O(n log n).",
      example: [
        { input: "head = [4,2,1,3]", output: "[1,2,3,4]", explanation: "Sorted using merge sort." }
      ],
      company: ["Deloitte", "Capgemini"],
      difficulty: "Hard"
    },
    {
      question: "Add two numbers represented as linked lists.",
      example: [
        { input: "l1 = [2,4,3], l2 = [5,6,4]", output: "[7,0,8]", explanation: "342+465=807" }
      ],
      company: ["Microsoft", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Remove duplicates from sorted linked list.",
      example: [
        { input: "head = [1,1,2]", output: "[1,2]", explanation: "Duplicates removed." }
      ],
      company: ["Wipro", "Mindtree"],
      difficulty: "Easy"
    },
    {
      question: "Remove duplicates from unsorted linked list.",
      example: [
        { input: "head = [1,2,3,2,4]", output: "[1,2,3,4]", explanation: "Duplicates removed using hashing." }
      ],
      company: ["Infosys", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Reverse nodes in k-group.",
      example: [
        { input: "head = [1,2,3,4,5], k=2", output: "[2,1,4,3,5]", explanation: "Pairs reversed." }
      ],
      company: ["Amazon", "Microsoft"],
      difficulty: "Hard"
    },
    {
      question: "Check if two linked lists are identical.",
      example: [
        { input: "list1=[1,2,3], list2=[1,2,3]", output: "true", explanation: "Lists are identical." }
      ],
      company: ["TCS", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Clone a linked list with random pointers.",
      example: [
        { input: "head=[7,null],[13,0],[11,4],[10,2],[1,0]", output: "deep copy of list", explanation: "Random pointers handled." }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Hard"
    },
    {
      question: "Find intersection node in Y shaped linked list.",
      example: [
        { input: "list1=[10,15,30], list2=[3,6,9,15,30]", output: "15", explanation: "First common node is 15." }
      ],
      company: ["Deloitte", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Delete node in a linked list (given only access to that node).",
      example: [
        { input: "node=5 in [4,5,1,9]", output: "[4,1,9]", explanation: "Deleted node 5." }
      ],
      company: ["Microsoft", "Capgemini"],
      difficulty: "Easy"
    },
    {
      question: "Swap nodes in pairs.",
      example: [
        { input: "head=[1,2,3,4]", output: "[2,1,4,3]", explanation: "Every two nodes swapped." }
      ],
      company: ["TCS", "Mindtree"],
      difficulty: "Medium"
    },

    {
      question: "Odd even linked list rearrangement.",
      example: [
        { input: "head=[1,2,3,4,5]", output: "[1,3,5,2,4]", explanation: "Odds followed by evens." }
      ],
      company: ["Amazon", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Delete duplicates from sorted list II (remove all duplicates).",
      example: [
        { input: "head=[1,2,3,3,4,4,5]", output: "[1,2,5]", explanation: "Only unique nodes kept." }
      ],
      company: ["Microsoft", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Split linked list into k parts.",
      example: [
        { input: "head=[1,2,3,4,5,6,7,8,9,10], k=3", output: "[[1,2,3,4],[5,6,7],[8,9,10]]", explanation: "Split into equal parts." }
      ],
      company: ["Wipro", "TCS"],
      difficulty: "Hard"
    },
    {
      question: "Check if linked list is circular.",
      example: [
        { input: "head with loop", output: "true", explanation: "Detected circular structure." }
      ],
      company: ["Mindtree", "Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Reverse a doubly linked list.",
      example: [
        { input: "1 <-> 2 <-> 3 <-> 4", output: "4 <-> 3 <-> 2 <-> 1", explanation: "DLL reversed." }
      ],
      company: ["Capgemini", "TCS"],
      difficulty: "Easy"
    },
    {
      question: "Find length of loop in linked list.",
      example: [
        { input: "head=[1,2,3,4,5] with loop at 3", output: "3", explanation: "Loop length is 3." }
      ],
      company: ["Deloitte", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "LRU Cache using doubly linked list + hashmap.",
      example: [
        { input: "capacity=2, ops=[put(1,1),put(2,2),get(1),put(3,3),get(2)]", output: "[1,-1]", explanation: "Implemented LRU cache." }
      ],
      company: ["Amazon", "Microsoft"],
      difficulty: "Hard"
    },
    {
      question: "Check if linked list has cycle using Floyd’s algorithm.",
      example: [
        { input: "head=[1,2,3,4,2]", output: "true", explanation: "Cycle detected with fast-slow pointers." }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Reorder list in pattern L0→Ln→L1→Ln-1→L2…",
      example: [
        { input: "head=[1,2,3,4]", output: "[1,4,2,3]", explanation: "Reordered list." }
      ],
      company: ["Deloitte", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Find kth node from end.",
      example: [
        { input: "head=[1,2,3,4,5], k=2", output: "4", explanation: "2nd node from end is 4." }
      ],
      company: ["Wipro", "Mindtree"],
      difficulty: "Easy"
    },
    {
      question: "Pairwise swap nodes without changing data.",
      example: [
        { input: "head=[10,20,30,40]", output: "[20,10,40,30]", explanation: "Nodes swapped." }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Find starting node of cycle in linked list.",
      example: [
        { input: "head=[1,2,3,4,5] with cycle at 3", output: "3", explanation: "Cycle starts at node 3." }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Medium"
    },
    {
      question: "Segregate even and odd nodes in linked list.",
      example: [
        { input: "head=[17,15,8,12,10,5,4]", output: "[8,12,10,4,17,15,5]", explanation: "Even nodes before odd nodes." }
      ],
      company: ["Deloitte", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Check if two linked lists are merge point at same data reference.",
      example: [
        { input: "list1=[1,2,3,4], list2=[6,7,3,4]", output: "3", explanation: "Common merge point is 3." }
      ],
      company: ["TCS", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Reverse alternate k nodes in linked list.",
      example: [
        { input: "head=[1,2,3,4,5,6,7,8,9], k=3", output: "[3,2,1,4,5,6,9,8,7]", explanation: "Alternate groups reversed." }
      ],
      company: ["Capgemini", "Wipro"],
      difficulty: "Hard"
    },
    {
      question: "Add 1 to a number represented by linked list.",
      example: [
        { input: "head=[1,9,9]", output: "[2,0,0]", explanation: "199+1=200" }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Multiply two numbers represented as linked lists.",
      example: [
        { input: "list1=[9,4,6], list2=[8,4]", output: "79464", explanation: "946*84=79464" }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Hard"
    },
    {
      question: "Delete alternate nodes in linked list.",
      example: [
        { input: "head=[1,2,3,4,5]", output: "[1,3,5]", explanation: "Removed alternate nodes." }
      ],
      company: ["Wipro", "Mindtree"],
      difficulty: "Easy"
    },
    {
      question: "Split circular linked list into two halves.",
      example: [
        { input: "head=[1,2,3,4,5,6] circular", output: "[1,2,3] and [4,5,6]", explanation: "Split into halves." }
      ],
      company: ["Deloitte", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Remove nodes having greater value on the right.",
      example: [
        { input: "head=[12,15,10,11,5,6,2,3]", output: "[15,11,6,3]", explanation: "Nodes with greater right removed." }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Medium"
    }
  ],
  "stack-queue": [
    {
      question: "Implement 2 stacks in a single array.",
      example: [
        {
          input: "push1(10), push2(20), push1(30)",
          output: "stack1: [10,30], stack2: [20]",
          explanation: "Two stacks share the same array space without collision."
        }
      ],
      company: ["TCS", "Wipro", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Implement a circular queue.",
      example: [
        {
          input: "enqueue(10), enqueue(20), dequeue()",
          output: "10",
          explanation: "Circular queue allows reuse of empty spaces."
        }
      ],
      company: ["Cognizant", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Check for balanced parentheses using stack.",
      example: [
        {
          input: "s = '()[]{}'",
          output: "true",
          explanation: "All brackets are properly closed and nested."
        }
      ],
      company: ["TCS", "Mindtree", "Deloitte"],
      difficulty: "Easy"
    },
    {
      question: "Evaluate a postfix expression using stack.",
      example: [
        {
          input: "exp = '231*+9-'",
          output: "-4",
          explanation: "Expression is evaluated step by step using stack."
        }
      ],
      company: ["Infosys", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Implement an LRU Cache using queue and hashmap.",
      example: [
        {
          input: "put(1,1), put(2,2), get(1), put(3,3), get(2)",
          output: "[1,-1]",
          explanation: "Least Recently Used element is evicted."
        }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Hard"
    },
    {
      question: "Sort a stack using recursion.",
      example: [
        {
          input: "stack = [3,1,4,2]",
          output: "[1,2,3,4]",
          explanation: "Stack is sorted in ascending order recursively."
        }
      ],
      company: ["TCS", "Cognizant"],
      difficulty: "Medium"
    },
    {
      question: "Implement a stack using queues.",
      example: [
        {
          input: "push(1), push(2), pop()",
          output: "2",
          explanation: "Use two queues to simulate stack behavior."
        }
      ],
      company: ["Infosys", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Implement a queue using stacks.",
      example: [
        {
          input: "enqueue(1), enqueue(2), dequeue()",
          output: "1",
          explanation: "Use two stacks to simulate queue behavior."
        }
      ],
      company: ["Wipro", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Next Greater Element using stack.",
      example: [
        {
          input: "nums = [4,5,2,25]",
          output: "[5,25,25,-1]",
          explanation: "Find the next greater element for each element."
        }
      ],
      company: ["TCS", "Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Next Smaller Element using stack.",
      example: [
        {
          input: "nums = [4,5,2,10]",
          output: "[2,2,-1,-1]",
          explanation: "Find the next smaller element for each element."
        }
      ],
      company: ["Infosys", "Tech Mahindra"],
      difficulty: "Medium"
    },
    {
      question: "Design a Min Stack.",
      example: [
        {
          input: "push(-2), push(0), push(-3), getMin()",
          output: "-3",
          explanation: "Stack supports O(1) getMin operation."
        }
      ],
      company: ["Amazon", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Design a Max Stack.",
      example: [
        {
          input: "push(5), push(1), push(5), popMax()",
          output: "5",
          explanation: "Stack supports O(1) getMax operation."
        }
      ],
      company: ["Google", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Implement k queues in a single array.",
      example: [
        {
          input: "enqueue(1 in q1), enqueue(2 in q2)",
          output: "q1=[1], q2=[2]",
          explanation: "Efficiently implement multiple queues in single array."
        }
      ],
      company: ["TCS", "Capgemini"],
      difficulty: "Hard"
    },
    {
      question: "Stock Span Problem using stack.",
      example: [
        {
          input: "prices = [100, 80, 60, 70, 60, 75, 85]",
          output: "[1,1,1,2,1,4,6]",
          explanation: "Find stock span for each day using stack."
        }
      ],
      company: ["Wipro", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Celebrity Problem using stack.",
      example: [
        {
          input: "matrix representing knows relation",
          output: "2",
          explanation: "Person 2 is celebrity as everyone knows them."
        }
      ],
      company: ["TCS", "Cognizant"],
      difficulty: "Medium"
    },
    {
      question: "Implement Deque (Double Ended Queue).",
      example: [
        {
          input: "insertFront(10), insertLast(20), deleteFront()",
          output: "10",
          explanation: "Deque supports insertion and deletion at both ends."
        }
      ],
      company: ["Capgemini", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Sliding Window Maximum using deque.",
      example: [
        {
          input: "nums = [1,3,-1,-3,5,3,6,7], k=3",
          output: "[3,3,5,5,6,7]",
          explanation: "Find max in every sliding window of size k."
        }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Hard"
    },
    {
      question: "Largest Rectangle in Histogram using stack.",
      example: [
        {
          input: "heights = [2,1,5,6,2,3]",
          output: "10",
          explanation: "Max area rectangle = 10."
        }
      ],
      company: ["Google", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Implement priority queue using heap.",
      example: [
        {
          input: "insert(10), insert(5), extractMax()",
          output: "10",
          explanation: "Priority queue returns highest priority element."
        }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Implement monotonic stack.",
      example: [
        {
          input: "nums = [3,7,8,4]",
          output: "[7,8,-1,-1]",
          explanation: "Maintains increasing order to find next greater."
        }
      ],
      company: ["Mindtree", "Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Design a circular deque.",
      example: [
        {
          input: "insertFront(1), insertLast(2), deleteLast()",
          output: "2",
          explanation: "Circular deque supports wrap-around operations."
        }
      ],
      company: ["Wipro", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Check palindrome using stack and queue.",
      example: [
        {
          input: "str = 'madam'",
          output: "true",
          explanation: "Queue checks order, stack checks reverse order."
        }
      ],
      company: ["Infosys", "Capgemini"],
      difficulty: "Easy"
    },
    {
      question: "Generate binary numbers from 1 to n using queue.",
      example: [
        {
          input: "n=5",
          output: "[1,10,11,100,101]",
          explanation: "Queue generates binary representation efficiently."
        }
      ],
      company: ["TCS", "Tech Mahindra"],
      difficulty: "Medium"
    },
    {
      question: "First non-repeating character in stream using queue.",
      example: [
        {
          input: "aabc",
          output: "a -1 b b",
          explanation: "Queue tracks frequency and order."
        }
      ],
      company: ["Wipro", "Cognizant"],
      difficulty: "Medium"
    },
    {
      question: "Implement stack that supports getMiddle() in O(1).",
      example: [
        {
          input: "push(1), push(2), push(3), getMiddle()",
          output: "2",
          explanation: "Use DLL + pointer to track middle element."
        }
      ],
      company: ["Deloitte", "TCS"],
      difficulty: "Hard"
    },
    {
      question: "Implement queue that supports getMin().",
      example: [
        {
          input: "enqueue(3), enqueue(1), getMin()",
          output: "1",
          explanation: "Use auxiliary deque to track min values."
        }
      ],
      company: ["Capgemini", "Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Implement k stacks in a single array.",
      example: [
        {
          input: "push(1 in s1), push(2 in s2)",
          output: "s1=[1], s2=[2]",
          explanation: "Use space-efficient implementation for k stacks."
        }
      ],
      company: ["Wipro", "Infosys"],
      difficulty: "Hard"
    },
    {
      question: "Decode string using stack.",
      example: [
        {
          input: "s = '3[a2[c]]'",
          output: "accaccacc",
          explanation: "Stack decodes nested repeat patterns."
        }
      ],
      company: ["TCS", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Reverse a queue using stack.",
      example: [
        {
          input: "q = [1,2,3,4]",
          output: "[4,3,2,1]",
          explanation: "Push into stack and pop back to queue."
        }
      ],
      company: ["Mindtree", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Interleave first half and second half of queue.",
      example: [
        {
          input: "[1,2,3,4]",
          output: "[1,3,2,4]",
          explanation: "Split and interleave using stack."
        }
      ],
      company: ["Accenture", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Reverse first k elements of a queue.",
      example: [
        {
          input: "q=[1,2,3,4,5], k=3",
          output: "[3,2,1,4,5]",
          explanation: "Reverse first k using stack."
        }
      ],
      company: ["Cognizant", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Design circular tour (Gas Station problem).",
      example: [
        {
          input: "gas=[1,2,3,4], cost=[2,2,2,2]",
          output: "3",
          explanation: "Start index = 3 allows completing the tour."
        }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Implement a stack with constant time duplicate check.",
      example: [
        {
          input: "push(1), push(2), push(1)",
          output: "duplicate found",
          explanation: "Use hashset + stack."
        }
      ],
      company: ["Wipro", "Capgemini"],
      difficulty: "Hard"
    },
    {
      question: "Remove consecutive duplicates in stack.",
      example: [
        {
          input: "stack=[a,a,b,b,c,c,c,a]",
          output: "[a,b,c,a]",
          explanation: "Pop if top equals current."
        }
      ],
      company: ["Mindtree", "Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Clone a stack without using extra space.",
      example: [
        {
          input: "stack=[1,2,3]",
          output: "[1,2,3]",
          explanation: "Use recursion for cloning."
        }
      ],
      company: ["TCS", "Cognizant"],
      difficulty: "Medium"
    },
    {
      question: "Find maximum of minimums for every window size.",
      example: [
        {
          input: "arr=[10,20,30,50,10,70,30]",
          output: "[70,30,20,10,10,10,10]",
          explanation: "Use stack for range queries."
        }
      ],
      company: ["Amazon", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Check if queue can be sorted into another queue using a stack.",
      example: [
        {
          input: "q=[5,1,2,3,4]",
          output: "Yes",
          explanation: "Use stack as buffer."
        }
      ],
      company: ["Capgemini", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Find the maximum width ramp.",
      example: [
        {
          input: "arr=[6,0,8,2,1,5]",
          output: "4",
          explanation: "Width ramp (arr[i] <= arr[j]) using stack."
        }
      ],
      company: ["Microsoft", "Google"],
      difficulty: "Hard"
    },
    {
      question: "Remove k digits to form smallest number.",
      example: [
        {
          input: "num=1432219, k=3",
          output: "1219",
          explanation: "Monotonic stack removes digits."
        }
      ],
      company: ["Amazon", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Simplify directory path using stack.",
      example: [
        {
          input: "/a/./b/../../c/",
          output: "/c",
          explanation: "Stack handles '..' and '.' in paths."
        }
      ],
      company: ["TCS", "Microsoft"],
      difficulty: "Easy"
    },
    {
      question: "Implement queue using linked list.",
      example: [
        {
          input: "enqueue(10), enqueue(20), dequeue()",
          output: "10",
          explanation: "Front and rear pointers manage queue."
        }
      ],
      company: ["Infosys", "Tech Mahindra"],
      difficulty: "Easy"
    },
    {
      question: "Check if stack permutation is valid.",
      example: [
        {
          input: "input=[1,2,3], output=[2,1,3]",
          output: "true",
          explanation: "Possible by stack operations."
        }
      ],
      company: ["TCS", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Find span of stock prices using queue.",
      example: [
        {
          input: "prices=[100,80,60,70,60,75,85]",
          output: "[1,1,1,2,1,4,6]",
          explanation: "Queue-based span calculation."
        }
      ],
      company: ["Infosys", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Binary tree level order traversal using queue.",
      example: [
        {
          input: "root=[1,2,3,null,4]",
          output: "[[1],[2,3],[4]]",
          explanation: "Queue processes level by level."
        }
      ],
      company: ["TCS", "Mindtree"],
      difficulty: "Easy"
    },
    {
      question: "Rotten oranges problem using queue.",
      example: [
        {
          input: "grid=[[2,1,1],[1,1,0],[0,1,1]]",
          output: "4",
          explanation: "Multi-source BFS using queue."
        }
      ],
      company: ["Accenture", "Cognizant"],
      difficulty: "Medium"
    },
    {
      question: "Maximum of minimum for every window size using deque.",
      example: [
        {
          input: "arr=[10,20,30,50,10,70,30]",
          output: "[70,30,20,10,10,10,10]",
          explanation: "Use deque to optimize window queries."
        }
      ],
      company: ["Google", "Microsoft"],
      difficulty: "Hard"
    },
    {
      question: "Implement stack supporting increment of bottom k elements.",
      example: [
        {
          input: "push(1), push(2), inc(2,1), pop()",
          output: "3",
          explanation: "Increment bottom k efficiently."
        }
      ],
      company: ["Amazon", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Design a bounded blocking queue.",
      example: [
        {
          input: "capacity=2, enqueue(1), enqueue(2), dequeue()",
          output: "1",
          explanation: "Queue blocks when full or empty."
        }
      ],
      company: ["Deloitte", "Infosys"],
      difficulty: "Hard"
    },
    {
      question: "Online stock span problem using monotonic stack.",
      example: [
        {
          input: "prices=[100,80,60,70,60,75,85]",
          output: "[1,1,1,2,1,4,6]",
          explanation: "Span calculated in O(n)."
        }
      ],
      company: ["TCS", "Capgemini"],
      difficulty: "Medium"
    },
  ],
  "recursion-backtracking": [
    {
      question: "Generate all subsets of a set of distinct integers.",
      example: [
        {
          input: "nums = [1,2,3]",
          output: "[[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]]",
          explanation: "Use recursion to include/exclude each element."
        }
      ],
      company: ["TCS", "Wipro", "Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Generate all permutations of a string.",
      example: [
        {
          input: "s = 'abc'",
          output: "['abc','acb','bac','bca','cab','cba']",
          explanation: "Swap characters recursively to generate permutations."
        }
      ],
      company: ["Cognizant", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Solve N-Queens problem.",
      example: [
        {
          input: "n = 4",
          output: "[['.Q..','...Q','Q...','..Q.'],['..Q.','Q...','...Q','.Q..']]",
          explanation: "Place queens recursively and backtrack when unsafe."
        }
      ],
      company: ["Deloitte", "Microsoft"],
      difficulty: "Hard"
    },
    {
      question: "Word search in a 2D grid.",
      example: [
        {
          input: "board=[['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word='ABCCED'",
          output: "true",
          explanation: "DFS + backtracking to match word."
        }
      ],
      company: ["TCS", "Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Rat in a Maze problem.",
      example: [
        {
          input: "maze=[[1,0,0,0],[1,1,0,1],[0,1,0,0],[1,1,1,1]]",
          output: "['DDRDRR','DRDDRR']",
          explanation: "Move in maze using backtracking."
        }
      ],
      company: ["Infosys", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Sudoku Solver.",
      example: [
        {
          input: "partially filled 9x9 sudoku grid",
          output: "Solved sudoku grid",
          explanation: "Try filling numbers and backtrack if invalid."
        }
      ],
      company: ["Microsoft", "TCS"],
      difficulty: "Hard"
    },
    {
      question: "Find all valid parentheses combinations.",
      example: [
        {
          input: "n = 3",
          output: "['((()))','(()())','(())()','()(())','()()()']",
          explanation: "Add '(' and ')' recursively with balance check."
        }
      ],
      company: ["Cognizant", "Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Print all paths from source to destination in a graph.",
      example: [
        {
          input: "graph = [[1,2],[3],[3],[]], source=0, destination=3",
          output: "[[0,1,3],[0,2,3]]",
          explanation: "DFS with backtracking for all paths."
        }
      ],
      company: ["TCS", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Knight’s Tour problem.",
      example: [
        {
          input: "n=5 board",
          output: "One of the valid knight tours",
          explanation: "Move knight recursively and backtrack when stuck."
        }
      ],
      company: ["Capgemini", "Wipro"],
      difficulty: "Hard"
    },
    {
      question: "Palindrome Partitioning.",
      example: [
        {
          input: "s='aab'",
          output: "[['a','a','b'],['aa','b']]",
          explanation: "Partition string into palindromes recursively."
        }
      ],
      company: ["Deloitte", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Combination Sum problem.",
      example: [
        {
          input: "candidates=[2,3,6,7], target=7",
          output: "[[2,2,3],[7]]",
          explanation: "Try candidates recursively and backtrack."
        }
      ],
      company: ["TCS", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Generate all binary strings without consecutive 1s.",
      example: [
        {
          input: "n=3",
          output: "['000','001','010','100','101']",
          explanation: "Avoid adding '11' consecutively."
        }
      ],
      company: ["Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Word Break Problem.",
      example: [
        {
          input: "s='leetcode', wordDict=['leet','code']",
          output: "true",
          explanation: "Check recursively if word can be segmented."
        }
      ],
      company: ["Deloitte", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "M-Coloring problem.",
      example: [
        {
          input: "graph=[[1,2],[0,2],[0,1]], m=3",
          output: "true",
          explanation: "Assign colors recursively ensuring no adjacent nodes clash."
        }
      ],
      company: ["Capgemini", "Mindtree"],
      difficulty: "Hard"
    },
    {
      question: "Generate all letter combinations of a phone number.",
      example: [
        {
          input: "digits='23'",
          output: "['ad','ae','af','bd','be','bf','cd','ce','cf']",
          explanation: "Use recursion to map digits to letters."
        }
      ],
      company: ["TCS", "Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Solve Josephus problem recursively.",
      example: [
        {
          input: "n=7, k=3",
          output: "3",
          explanation: "Recursive elimination to find safe position."
        }
      ],
      company: ["Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Partition array into k subsets with equal sum.",
      example: [
        {
          input: "nums=[4,3,2,3,5,2,1], k=4",
          output: "true",
          explanation: "Backtrack to distribute numbers into k buckets."
        }
      ],
      company: ["Wipro", "TCS"],
      difficulty: "Hard"
    },
    {
      question: "Generate Gray codes of n bits.",
      example: [
        {
          input: "n=2",
          output: "[00,01,11,10]",
          explanation: "Recursive relation to generate gray codes."
        }
      ],
      company: ["Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Count paths in a grid with obstacles.",
      example: [
        {
          input: "grid=[[0,0,0],[0,1,0],[0,0,0]]",
          output: "2",
          explanation: "Backtrack through grid avoiding obstacles."
        }
      ],
      company: ["Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Generate all subsets with duplicates allowed.",
      example: [
        {
          input: "nums=[1,2,2]",
          output: "[[],[1],[2],[1,2],[2,2],[1,2,2]]",
          explanation: "Sort and backtrack while skipping duplicates."
        }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Generate unique permutations of an array with duplicates.",
      example: [
        {
          input: "nums=[1,1,2]",
          output: "[[1,1,2],[1,2,1],[2,1,1]]",
          explanation: "Skip duplicates using visited array."
        }
      ],
      company: ["TCS", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Restore IP Addresses from string.",
      example: [
        {
          input: "s='25525511135'",
          output: "['255.255.11.135','255.255.111.35']",
          explanation: "Split string recursively ensuring valid IP parts."
        }
      ],
      company: ["Microsoft", "Infosys"],
      difficulty: "Hard"
    },
    {
      question: "Solve Tower of Hanoi problem.",
      example: [
        {
          input: "n=3",
          output: "Move disk 1 from A->C ...",
          explanation: "Recursive transfer between rods."
        }
      ],
      company: ["Capgemini"],
      difficulty: "Easy"
    },
    {
      question: "Word Ladder path search.",
      example: [
        {
          input: "begin='hit', end='cog', wordList=['hot','dot','dog','lot','log','cog']",
          output: "5",
          explanation: "DFS/Backtracking for path transformation."
        }
      ],
      company: ["Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Combination Sum II (no duplicate sets).",
      example: [
        {
          input: "candidates=[10,1,2,7,6,1,5], target=8",
          output: "[[1,1,6],[1,2,5],[1,7],[2,6]]",
          explanation: "Sort array and backtrack while skipping duplicates."
        }
      ],
      company: ["Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Word Search II using dictionary.",
      example: [
        {
          input: "board=[['o','a','a'],['e','t','a'],['i','h','k']], words=['oath','pea','eat','rain']",
          output: "['oath','eat']",
          explanation: "DFS from each cell with backtracking."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Hard"
    },
    {
      question: "Generate balanced binary trees of n nodes.",
      example: [
        {
          input: "n=3",
          output: "All possible unique BSTs",
          explanation: "Recursively choose root and build left/right."
        }
      ],
      company: ["Infosys"],
      difficulty: "Hard"
    },
    {
      question: "Solve Crossword puzzle with recursion.",
      example: [
        {
          input: "board with words list",
          output: "Filled crossword",
          explanation: "Place words and backtrack when invalid."
        }
      ],
      company: ["Capgemini"],
      difficulty: "Hard"
    },
    {
      question: "Partition to K equal sum subsets (Leetcode 698).",
      example: [
        {
          input: "nums=[4,3,2,3,5,2,1], k=4",
          output: "true",
          explanation: "Distribute elements recursively."
        }
      ],
      company: ["TCS"],
      difficulty: "Hard"
    },
    {
      question: "Generate all palindromic permutations.",
      example: [
        {
          input: "s='aabb'",
          output: "['abba','baab']",
          explanation: "Count chars and backtrack to form palindrome."
        }
      ],
      company: ["Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Find all unique paths from top-left to bottom-right in a grid (backtracking).",
      example: [
        { input: "m = 3, n = 2", output: "3", explanation: "Paths: Right→Right→Down, Right→Down→Right, Down→Right→Right" }
      ],
      company: ["Amazon", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Generate all possible subsets of a set of distinct integers.",
      example: [
        { input: "nums = [1,2,3]", output: "[[], [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3]]", explanation: "All subsets generated." }
      ],
      company: ["TCS", "Cognizant"],
      difficulty: "Medium"
    },
    {
      question: "Find all unique subsets when the array may contain duplicates.",
      example: [
        { input: "nums = [1,2,2]", output: "[[], [1], [2], [1,2], [2,2], [1,2,2]]", explanation: "Handle duplicates carefully." }
      ],
      company: ["Deloitte", "Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Count all unique paths in a grid with obstacles using recursion.",
      example: [
        { input: "grid = [[0,0,0],[0,1,0],[0,0,0]]", output: "2", explanation: "Two paths exist avoiding obstacle." }
      ],
      company: ["Microsoft", "TCS"],
      difficulty: "Hard"
    },
    {
      question: "Find all valid IP address combinations from a string of digits.",
      example: [
        { input: "s = '25525511135'", output: '["255.255.11.135","255.255.111.35"]', explanation: "Valid IPs restored." }
      ],
      company: ["Amazon", "Infosys"],
      difficulty: "Hard"
    },
    {
      question: "Solve the Word Search problem using recursion and backtracking.",
      example: [
        { input: "board = [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word = 'ABCCED'", output: "true", explanation: "Word found in board." }
      ],
      company: ["Wipro", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Find all possible expressions by adding +, -, * between digits to evaluate to target.",
      example: [
        { input: "num = '123', target = 6", output: '["1+2+3","1*2*3"]', explanation: "Valid expressions found." }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Partition a string into all possible palindrome partitions.",
      example: [
        { input: "s = 'aab'", output: '[["a","a","b"], ["aa","b"]]', explanation: "Palindrome partitions generated." }
      ],
      company: ["TCS", "Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Solve Rat in a Maze problem using recursion and backtracking.",
      example: [
        { input: "maze = [[1,0,0,0],[1,1,0,1],[1,1,0,0],[0,1,1,1]]", output: '["DDRDRR","DRDDRR"]', explanation: "All valid paths found." }
      ],
      company: ["Wipro", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Count number of ways to place k knights on a chessboard such that none attack each other.",
      example: [
        { input: "n = 3, k = 2", output: "28", explanation: "28 valid placements possible." }
      ],
      company: ["Amazon", "Capgemini"],
      difficulty: "Hard"
    },
  ],
  "searching-sorting": [
    {
      question: "Find the index of first occurrence of target in a sorted array using Binary Search.",
      example: [
        {
          input: "arr=[1,2,2,2,3,4], target=2",
          output: "1",
          explanation: "Use binary search with mid check to move left."
        }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Find the index of last occurrence of target in a sorted array.",
      example: [
        {
          input: "arr=[1,2,2,2,3,4], target=2",
          output: "3",
          explanation: "Modify binary search to move right."
        }
      ],
      company: ["Wipro", "Cognizant"],
      difficulty: "Easy"
    },
    {
      question: "Find the floor of an element in a sorted array.",
      example: [
        {
          input: "arr=[1,2,4,6,10], target=5",
          output: "4",
          explanation: "Binary search to find greatest element <= target."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Find the ceil of an element in a sorted array.",
      example: [
        {
          input: "arr=[1,2,4,6,10], target=5",
          output: "6",
          explanation: "Binary search to find smallest element >= target."
        }
      ],
      company: ["Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Search an element in a rotated sorted array.",
      example: [
        {
          input: "arr=[4,5,6,7,0,1,2], target=0",
          output: "4",
          explanation: "Modified binary search considering rotation."
        }
      ],
      company: ["Deloitte", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Find minimum element in rotated sorted array.",
      example: [
        {
          input: "arr=[3,4,5,1,2]",
          output: "1",
          explanation: "Binary search using mid and high comparison."
        }
      ],
      company: ["Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Find peak element in an array.",
      example: [
        {
          input: "arr=[1,2,1,3,5,6,4]",
          output: "5",
          explanation: "Binary search to find peak greater than neighbors."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Square root of a number using Binary Search.",
      example: [
        {
          input: "x=8",
          output: "2",
          explanation: "Use binary search till floor(sqrt(x))."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Find the single element in a sorted array where every element appears twice except one.",
      example: [
        {
          input: "arr=[1,1,2,3,3,4,4,8,8]",
          output: "2",
          explanation: "Binary search using even/odd index check."
        }
      ],
      company: ["Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Search element in infinite sorted array.",
      example: [
        {
          input: "arr (infinite)= [2,3,4,10,40,...], target=10",
          output: "3",
          explanation: "Expand range exponentially, then apply binary search."
        }
      ],
      company: ["Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Find position of first 1 in infinite binary sorted array.",
      example: [
        {
          input: "arr(infinite)=[0,0,0,1,1,1...]",
          output: "3",
          explanation: "Find range of 1 then binary search."
        }
      ],
      company: ["Cognizant"],
      difficulty: "Medium"
    },
    {
      question: "Allocate minimum number of pages to students.",
      example: [
        {
          input: "books=[12,34,67,90], m=2",
          output: "113",
          explanation: "Binary search on answer (max pages per student)."
        }
      ],
      company: ["Infosys", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Painters Partition Problem.",
      example: [
        {
          input: "boards=[10,20,30,40], k=2",
          output: "60",
          explanation: "Binary search on minimum maximum time."
        }
      ],
      company: ["Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Aggressive Cows Problem.",
      example: [
        {
          input: "stalls=[1,2,4,8,9], cows=3",
          output: "3",
          explanation: "Binary search on minimum distance."
        }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Koko Eating Bananas Problem.",
      example: [
        {
          input: "piles=[3,6,7,11], h=8",
          output: "4",
          explanation: "Binary search on eating speed."
        }
      ],
      company: ["Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Median of two sorted arrays.",
      example: [
        {
          input: "arr1=[1,3], arr2=[2]",
          output: "2.0",
          explanation: "Binary search partition method."
        }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Find missing element in AP using Binary Search.",
      example: [
        {
          input: "arr=[2,4,6,10,12]",
          output: "8",
          explanation: "Binary search using expected vs actual element."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Count occurrences of a number in sorted array.",
      example: [
        {
          input: "arr=[1,2,2,2,3], target=2",
          output: "3",
          explanation: "Find first and last occurrence using binary search."
        }
      ],
      company: ["Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Find index of element in bitonic array.",
      example: [
        {
          input: "arr=[1,3,8,12,4,2], target=4",
          output: "4",
          explanation: "Find peak then binary search in both halves."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Find k closest elements to x in sorted array.",
      example: [
        {
          input: "arr=[1,2,3,4,5], k=4, x=3",
          output: "[1,2,3,4]",
          explanation: "Binary search + sliding window."
        }
      ],
      company: ["Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Find majority element using sorting.",
      example: [
        {
          input: "arr=[3,2,3]",
          output: "3",
          explanation: "After sorting, middle element is majority."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Sort an array of 0s, 1s and 2s (Dutch National Flag).",
      example: [
        {
          input: "arr=[2,0,2,1,1,0]",
          output: "[0,0,1,1,2,2]",
          explanation: "Three-way partitioning."
        }
      ],
      company: ["Infosys", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Merge two sorted arrays in O(1) space.",
      example: [
        {
          input: "arr1=[1,4,7,8,10], arr2=[2,3,9]",
          output: "[1,2,3,4,7],[8,9,10]",
          explanation: "Gap method (Shell sort technique)."
        }
      ],
      company: ["Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Find inversion count in array.",
      example: [
        {
          input: "arr=[2,4,1,3,5]",
          output: "3",
          explanation: "Count during merge sort."
        }
      ],
      company: ["TCS", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Kth smallest element in unsorted array.",
      example: [
        {
          input: "arr=[7,10,4,3,20,15], k=3",
          output: "7",
          explanation: "QuickSelect algorithm."
        }
      ],
      company: ["Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Kth largest element in array.",
      example: [
        {
          input: "arr=[3,2,1,5,6,4], k=2",
          output: "5",
          explanation: "Heap/QuickSelect."
        }
      ],
      company: ["Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Find pair with sum closest to x in sorted array.",
      example: [
        {
          input: "arr=[10,22,28,29,30,40], x=54",
          output: "(22,30)",
          explanation: "Two pointers approach."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Find triplet with sum closest to target.",
      example: [
        {
          input: "arr=[-1,2,1,-4], target=1",
          output: "2",
          explanation: "Sort + two pointers."
        }
      ],
      company: ["Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Find maximum sum subarray (Kadane’s Algorithm).",
      example: [
        {
          input: "arr=[-2,1,-3,4,-1,2,1,-5,4]",
          output: "6",
          explanation: "Maximum subarray is [4,-1,2,1]."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Easy"
    },
    {
      question: "Find maximum sum circular subarray.",
      example: [
        {
          input: "arr=[5,-3,5]",
          output: "10",
          explanation: "Total sum - min subarray or Kadane’s."
        }
      ],
      company: ["Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Find pair with given sum in unsorted array.",
      example: [
        {
          input: "arr=[8,7,2,5,3,1], sum=10",
          output: "(8,2)",
          explanation: "Use hashing."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Find missing number in array of 1 to n.",
      example: [
        {
          input: "arr=[1,2,4,5], n=5",
          output: "3",
          explanation: "Sum formula or XOR."
        }
      ],
      company: ["Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Find duplicate number in array of n+1 elements.",
      example: [
        {
          input: "arr=[1,3,4,2,2]",
          output: "2",
          explanation: "Floyd’s cycle detection."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Find smallest missing positive number.",
      example: [
        {
          input: "arr=[3,4,-1,1]",
          output: "2",
          explanation: "Place elements at correct index."
        }
      ],
      company: ["Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Merge intervals problem.",
      example: [
        {
          input: "intervals=[[1,3],[2,6],[8,10],[15,18]]",
          output: "[[1,6],[8,10],[15,18]]",
          explanation: "Sort intervals then merge overlapping."
        }
      ],
      company: ["Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Insert interval problem.",
      example: [
        {
          input: "intervals=[[1,3],[6,9]], newInterval=[2,5]",
          output: "[[1,5],[6,9]]",
          explanation: "Merge overlapping intervals."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Sort characters by frequency.",
      example: [
        {
          input: "s='tree'",
          output: "eetr",
          explanation: "Hashing + sort."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Relative sort array.",
      example: [
        {
          input: "arr1=[2,3,1,3,2,4,6,7,9,2,19], arr2=[2,1,4,3,9,6]",
          output: "[2,2,2,1,4,3,3,9,6,7,19]",
          explanation: "Use counting/hashmap."
        }
      ],
      company: ["Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Top K frequent elements.",
      example: [
        {
          input: "nums=[1,1,1,2,2,3], k=2",
          output: "[1,2]",
          explanation: "Hashmap + heap."
        }
      ],
      company: ["Deloitte", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Find smallest k numbers in array.",
      example: [
        {
          input: "arr=[3,2,1], k=2",
          output: "[1,2]",
          explanation: "Heap/QuickSelect."
        }
      ],
      company: ["Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Sort a nearly sorted (k-sorted) array.",
      example: [
        {
          input: "arr=[6,5,3,2,8,10,9], k=3",
          output: "[2,3,5,6,8,9,10]",
          explanation: "Min heap of size k+1."
        }
      ],
      company: ["Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Find missing and repeating number in array.",
      example: [
        {
          input: "arr=[4,3,6,2,1,1]",
          output: "Missing=5, Repeating=1",
          explanation: "XOR or hashing."
        }
      ],
      company: ["TCS", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Count triplets with sum smaller than target.",
      example: [
        {
          input: "arr=[-2,0,1,3], target=2",
          output: "2",
          explanation: "Sort + two pointers."
        }
      ],
      company: ["Cognizant"],
      difficulty: "Medium"
    },
    {
      question: "Find minimum difference pair between two arrays.",
      example: [
        {
          input: "arr1=[1,3,15,11,2], arr2=[23,127,235,19,8]",
          output: "3",
          explanation: "Sort + two pointers."
        }
      ],
      company: ["Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Find kth missing positive number.",
      example: [
        {
          input: "arr=[2,3,4,7,11], k=5",
          output: "9",
          explanation: "Binary search on missing count."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Find minimum number of platforms required for trains.",
      example: [
        {
          input: "arr=[900,940,950,1100,1500,1800], dep=[910,1200,1120,1130,1900,2000]",
          output: "3",
          explanation: "Sort arrivals and departures."
        }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Easy"
    }
  ],
  hashing: [
    {
      question: "Two Sum Problem – Find indices of two numbers that add up to target.",
      example: [
        {
          input: "nums = [2,7,11,15], target=9",
          output: "[0,1]",
          explanation: "Use hashmap to store complements."
        }
      ],
      company: ["TCS", "Wipro", "Microsoft"],
      difficulty: "Easy"
    },
    {
      question: "Subarray with given sum.",
      example: [
        {
          input: "arr=[1,4,20,3,10,5], sum=33",
          output: "Subarray [20,3,10]",
          explanation: "Use hashmap to track prefix sums."
        }
      ],
      company: ["Infosys", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Check if subarray with 0 sum exists.",
      example: [
        {
          input: "arr=[4,2,-3,1,6]",
          output: "Yes",
          explanation: "Prefix sum repeats → subarray sum = 0."
        }
      ],
      company: ["Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Longest subarray with sum K.",
      example: [
        {
          input: "arr=[10,5,2,7,1,9], k=15",
          output: "4",
          explanation: "Use hashmap with prefix sum."
        }
      ],
      company: ["Cognizant", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Count distinct elements in every window of size K.",
      example: [
        {
          input: "arr=[1,2,1,3,4,2,3], k=4",
          output: "[3,4,4,3]",
          explanation: "Sliding window + hashmap."
        }
      ],
      company: ["Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Find all pairs with given sum in array.",
      example: [
        {
          input: "arr=[1,5,7,-1,5], sum=6",
          output: "[(1,5),(7,-1),(1,5)]",
          explanation: "Use hashmap to count complements."
        }
      ],
      company: ["TCS", "Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Find subarray with equal 0s and 1s.",
      example: [
        {
          input: "arr=[0,1,0]",
          output: "2",
          explanation: "Replace 0→-1, use prefix sum hashmap."
        }
      ],
      company: ["Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Longest consecutive sequence.",
      example: [
        {
          input: "arr=[100,4,200,1,3,2]",
          output: "4",
          explanation: "Hashset to track sequences."
        }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Count subarrays with given XOR.",
      example: [
        {
          input: "arr=[4,2,2,6,4], k=6",
          output: "4",
          explanation: "Prefix XOR + hashmap."
        }
      ],
      company: ["TCS"],
      difficulty: "Medium"
    },
    {
      question: "Find if array contains duplicate within K distance.",
      example: [
        {
          input: "arr=[1,2,3,1], k=3",
          output: "true",
          explanation: "Sliding window + hashset."
        }
      ],
      company: ["Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Group anagrams together.",
      example: [
        {
          input: "strs=[eat,tea,tan,ate,nat,bat]",
          output: "[[eat,tea,ate],[tan,nat],[bat]]",
          explanation: "Use sorted string/hashmap."
        }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Find first non-repeating character in a string.",
      example: [
        {
          input: "s=leetcode",
          output: "0",
          explanation: "Hashmap count frequencies."
        }
      ],
      company: ["Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Check if two arrays are equal or not.",
      example: [
        {
          input: "arr1=[1,2,5,4,0], arr2=[2,4,5,0,1]",
          output: "true",
          explanation: "Count using hashmap."
        }
      ],
      company: ["Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Check if array can be divided into pairs with sum divisible by k.",
      example: [
        {
          input: "arr=[9,7,5,3], k=6",
          output: "true",
          explanation: "Hashmap remainder counts."
        }
      ],
      company: ["Cognizant"],
      difficulty: "Medium"
    },
    {
      question: "Find common elements in three sorted arrays.",
      example: [
        {
          input: "arr1=[1,5,10,20,40,80], arr2=[6,7,20,80,100], arr3=[3,4,15,20,30,70,80,120]",
          output: "[20,80]",
          explanation: "Use hashmap or 3-pointer method."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Top K frequent elements.",
      example: [
        {
          input: "arr=[1,1,1,2,2,3], k=2",
          output: "[1,2]",
          explanation: "Hashmap + heap."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Check if given array is subset of another.",
      example: [
        {
          input: "arr1=[1,2,3,4,5], arr2=[2,4,3]",
          output: "true",
          explanation: "Store elements of larger in hashmap."
        }
      ],
      company: ["Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Find elements appearing more than n/3 times.",
      example: [
        {
          input: "arr=[3,2,3]",
          output: "[3]",
          explanation: "Hashmap frequency count."
        }
      ],
      company: ["Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Find two numbers with given XOR value.",
      example: [
        {
          input: "arr=[5,4,10,15,7,6], x=5",
          output: "(10,15)",
          explanation: "Store XOR in hashmap."
        }
      ],
      company: ["Accenture"],
      difficulty: "Hard"
    },
    {
      question: "Find subarray with equal number of vowels and consonants.",
      example: [
        {
          input: "s=abcdeiou",
          output: "8",
          explanation: "Prefix diff hashmap."
        }
      ],
      company: ["Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Find 2 numbers with sum closest to zero.",
      example: [
        {
          input: "arr=[1,60,-10,70,-80,85]",
          output: "[-80,85]",
          explanation: "Use sorting + hashmap."
        }
      ],
      company: ["TCS"],
      difficulty: "Medium"
    },
    {
      question: "Check if there exists subarray with equal sum of two halves.",
      example: [
        {
          input: "arr=[2,4,2,1,1,1,2,2]",
          output: "true",
          explanation: "Prefix sum hashmap."
        }
      ],
      company: ["Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Longest substring without repeating characters.",
      example: [
        {
          input: "s=abcabcbb",
          output: "3",
          explanation: "Hashmap + sliding window."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Check if two strings are isomorphic.",
      example: [
        {
          input: "s=egg, t=add",
          output: "true",
          explanation: "Mapping using hashmap."
        }
      ],
      company: ["Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Find missing number in range 1 to n using hashing.",
      example: [
        {
          input: "arr=[1,2,4,5], n=5",
          output: "3",
          explanation: "Mark visited in hashset."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Find duplicates in array using hashing.",
      example: [
        {
          input: "arr=[4,3,2,7,8,2,3,1]",
          output: "[2,3]",
          explanation: "Use hashmap frequency."
        }
      ],
      company: ["Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Find intersection of two arrays.",
      example: [
        {
          input: "nums1=[1,2,2,1], nums2=[2,2]",
          output: "[2]",
          explanation: "Use hashset."
        }
      ],
      company: ["Deloitte"],
      difficulty: "Easy"
    },
    {
      question: "Find union of two arrays.",
      example: [
        {
          input: "arr1=[1,2,3], arr2=[2,3,4]",
          output: "[1,2,3,4]",
          explanation: "Use hashset."
        }
      ],
      company: ["Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Check if array contains duplicate.",
      example: [
        {
          input: "arr=[1,2,3,1]",
          output: "true",
          explanation: "Use hashset."
        }
      ],
      company: ["Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Find all subarrays with equal number of 0s and 1s.",
      example: [
        {
          input: "arr=[0,0,1,0,1,1,1,0]",
          output: "8",
          explanation: "Prefix sum + hashmap."
        }
      ],
      company: ["TCS"],
      difficulty: "Medium"
    },
    {
      question: "Find majority element using hashmap.",
      example: [
        {
          input: "arr=[2,2,1,1,1,2,2]",
          output: "2",
          explanation: "Track frequency in hashmap."
        }
      ],
      company: ["Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Smallest window substring containing all characters.",
      example: [
        {
          input: "s=ADOBECODEBANC, t=ABC",
          output: "BANC",
          explanation: "Hashmap + sliding window."
        }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Check if two strings are anagrams.",
      example: [
        {
          input: "s=listen, t=silent",
          output: "true",
          explanation: "Count frequency in hashmap."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Find all starting indices of anagram of pattern in string.",
      example: [
        {
          input: "s=cbaebabacd, p=abc",
          output: "[0,6]",
          explanation: "Sliding window hashmap."
        }
      ],
      company: ["Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Count pairs with given XOR.",
      example: [
        {
          input: "arr=[5,4,10,15,7,6], x=5",
          output: "1",
          explanation: "Use hashmap with XOR property."
        }
      ],
      company: ["Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Find length of largest subarray with equal 0s,1s,2s.",
      example: [
        {
          input: "arr=[0,1,0,2,0,1,0]",
          output: "6",
          explanation: "Difference hashmap approach."
        }
      ],
      company: ["Cognizant"],
      difficulty: "Hard"
    },
    {
      question: "Count distinct elements in array.",
      example: [
        {
          input: "arr=[10,20,20,10,30,10]",
          output: "3",
          explanation: "Use hashset."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Find first repeating element.",
      example: [
        {
          input: "arr=[10,5,3,4,3,5,6]",
          output: "5",
          explanation: "Hashmap to track visited."
        }
      ],
      company: ["Infosys"],
      difficulty: "Easy"
    }
  ],
  "binary-trees": [
    {
      question: "Level Order Traversal of Binary Tree.",
      example: [
        {
          input: "root = [3,9,20,null,null,15,7]",
          output: "[[3],[9,20],[15,7]]",
          explanation: "Use queue for BFS traversal."
        }
      ],
      company: ["TCS", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Inorder Traversal of Binary Tree.",
      example: [
        {
          input: "root = [1,null,2,3]",
          output: "[1,3,2]",
          explanation: "Recursive or iterative stack."
        }
      ],
      company: ["Infosys", "Deloitte"],
      difficulty: "Easy"
    },
    {
      question: "Preorder Traversal of Binary Tree.",
      example: [
        {
          input: "root = [1,null,2,3]",
          output: "[1,2,3]",
          explanation: "Root → Left → Right."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Postorder Traversal of Binary Tree.",
      example: [
        {
          input: "root = [1,null,2,3]",
          output: "[3,2,1]",
          explanation: "Left → Right → Root."
        }
      ],
      company: ["Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Height of Binary Tree.",
      example: [
        {
          input: "root = [3,9,20,null,null,15,7]",
          output: "3",
          explanation: "Use recursion: 1 + max(left,right)."
        }
      ],
      company: ["Wipro", "Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Check if two trees are identical.",
      example: [
        {
          input: "root1=[1,2,3], root2=[1,2,3]",
          output: "true",
          explanation: "Check recursively root & subtrees."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Maximum Path Sum in Binary Tree.",
      example: [
        {
          input: "root=[-10,9,20,null,null,15,7]",
          output: "42",
          explanation: "Use recursion to track max gain."
        }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Hard"
    },
    {
      question: "Diameter of Binary Tree.",
      example: [
        {
          input: "root=[1,2,3,4,5]",
          output: "3",
          explanation: "Max of leftHeight+rightHeight."
        }
      ],
      company: ["Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Check if Binary Tree is Balanced.",
      example: [
        {
          input: "root=[3,9,20,null,null,15,7]",
          output: "true",
          explanation: "Check height difference ≤ 1."
        }
      ],
      company: ["Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Check if Binary Tree is Symmetric.",
      example: [
        {
          input: "root=[1,2,2,3,4,4,3]",
          output: "true",
          explanation: "Mirror recursion check."
        }
      ],
      company: ["Infosys", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Lowest Common Ancestor (LCA) in Binary Tree.",
      example: [
        {
          input: "root=[3,5,1,6,2,0,8,null,null,7,4], p=5, q=1",
          output: "3",
          explanation: "Recursive left/right subtree search."
        }
      ],
      company: ["TCS", "Amazon"],
      difficulty: "Medium"
    },
    {
      question: "Boundary Traversal of Binary Tree.",
      example: [
        {
          input: "root=[20,8,22,4,12,null,25,null,null,10,14]",
          output: "[20,8,4,10,14,25,22]",
          explanation: "Left boundary + leaves + right boundary."
        }
      ],
      company: ["Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Top View of Binary Tree.",
      example: [
        {
          input: "root=[1,2,3,4,5,6,7]",
          output: "[4,2,1,3,7]",
          explanation: "Hashmap with horizontal distance."
        }
      ],
      company: ["Infosys", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Bottom View of Binary Tree.",
      example: [
        {
          input: "root=[20,8,22,5,3,null,25,null,null,10,14]",
          output: "[5,10,3,14,25]",
          explanation: "Track vertical levels."
        }
      ],
      company: ["Accenture"],
      difficulty: "Medium"
    },
    {
      question: "Right View of Binary Tree.",
      example: [
        {
          input: "root=[1,2,3,null,5,null,4]",
          output: "[1,3,4]",
          explanation: "Take last node at each level."
        }
      ],
      company: ["Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Left View of Binary Tree.",
      example: [
        {
          input: "root=[1,2,3,4,5,null,6,null,null,7]",
          output: "[1,2,4,7]",
          explanation: "First node of each level."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Vertical Order Traversal of Binary Tree.",
      example: [
        {
          input: "root=[3,9,20,null,null,15,7]",
          output: "[[9],[3,15],[20],[7]]",
          explanation: "Use hashmap with horizontal distance."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Hard"
    },
    {
      question: "Zigzag Level Order Traversal.",
      example: [
        {
          input: "root=[3,9,20,null,null,15,7]",
          output: "[[3],[20,9],[15,7]]",
          explanation: "Alternate left-right BFS."
        }
      ],
      company: ["Amazon", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Maximum Depth of Binary Tree.",
      example: [
        {
          input: "root=[3,9,20,null,null,15,7]",
          output: "3",
          explanation: "Recursive max depth."
        }
      ],
      company: ["Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Minimum Depth of Binary Tree.",
      example: [
        {
          input: "root=[2,null,3,null,4,null,5,null,6]",
          output: "5",
          explanation: "Recursive or BFS approach."
        }
      ],
      company: ["Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Serialize and Deserialize Binary Tree.",
      example: [
        {
          input: "root=[1,2,3,null,null,4,5]",
          output: "Encoded String/Tree",
          explanation: "Preorder with null markers."
        }
      ],
      company: ["Microsoft", "Amazon"],
      difficulty: "Hard"
    },
    {
      question: "Convert Sorted Array to BST.",
      example: [
        {
          input: "nums=[-10,-3,0,5,9]",
          output: "Balanced BST",
          explanation: "Middle element as root recursively."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Construct Binary Tree from Inorder and Preorder Traversal.",
      example: [
        {
          input: "inorder=[9,3,15,20,7], preorder=[3,9,20,15,7]",
          output: "root=[3,9,20,null,null,15,7]",
          explanation: "Recursive mapping."
        }
      ],
      company: ["Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Check if tree is a valid BST.",
      example: [
        {
          input: "root=[2,1,3]",
          output: "true",
          explanation: "Check inorder sorted property."
        }
      ],
      company: ["Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Kth Smallest Element in BST.",
      example: [
        {
          input: "root=[3,1,4,null,2], k=1",
          output: "1",
          explanation: "Inorder traversal."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Invert Binary Tree.",
      example: [
        {
          input: "root=[4,2,7,1,3,6,9]",
          output: "[4,7,2,9,6,3,1]",
          explanation: "Swap left and right recursively."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Path Sum in Binary Tree.",
      example: [
        {
          input: "root=[5,4,8,11,null,13,4,7,2,null,null,null,1], sum=22",
          output: "true",
          explanation: "DFS check root-to-leaf path."
        }
      ],
      company: ["Accenture"],
      difficulty: "Easy"
    },
    {
      question: "All Root to Leaf Paths.",
      example: [
        {
          input: "root=[1,2,3,null,5]",
          output: "[1->2->5,1->3]",
          explanation: "DFS with path tracking."
        }
      ],
      company: ["Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Sum of Left Leaves.",
      example: [
        {
          input: "root=[3,9,20,null,null,15,7]",
          output: "24",
          explanation: "Add only left leaves."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Maximum Width of Binary Tree.",
      example: [
        {
          input: "root=[1,3,2,5,3,null,9]",
          output: "4",
          explanation: "Use BFS with indices."
        }
      ],
      company: ["Microsoft"],
      difficulty: "Hard"
    },
    {
      question: "Check if tree is complete binary tree.",
      example: [
        {
          input: "root=[1,2,3,4,5,6]",
          output: "true",
          explanation: "BFS until null appears."
        }
      ],
      company: ["Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Sum of Nodes at Kth Level.",
      example: [
        {
          input: "root=[1,2,3,4,5,6,7], k=2",
          output: "5",
          explanation: "Level order traversal."
        }
      ],
      company: ["Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Mirror of Binary Tree.",
      example: [
        {
          input: "root=[1,2,3,4,5]",
          output: "[1,3,2,null,null,5,4]",
          explanation: "Swap recursively."
        }
      ],
      company: ["Accenture"],
      difficulty: "Easy"
    },
    {
      question: "Count number of nodes in Binary Tree.",
      example: [
        {
          input: "root=[1,2,3,4,5,6]",
          output: "6",
          explanation: "Recursive count."
        }
      ],
      company: ["TCS"],
      difficulty: "Easy"
    },
    {
      question: "Check if two trees are mirror of each other.",
      example: [
        {
          input: "root1=[1,2,3], root2=[1,3,2]",
          output: "true",
          explanation: "Check recursively."
        }
      ],
      company: ["Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Maximum Leaf to Leaf Path Sum.",
      example: [
        {
          input: "root=[-15,5,6,-8,1,3,9,2,6,null,null,null,null,0,null,null,null,null,4,-1,null,null,10]",
          output: "27",
          explanation: "Track leaf-to-leaf paths."
        }
      ],
      company: ["Amazon", "Microsoft"],
      difficulty: "Hard"
    }
  ],
  "binary-search-trees": [
      {
        question: "Search in a Binary Search Tree.",
        example: [
          {
            input: "root = [4,2,7,1,3], val = 2",
            output: "[2,1,3]",
            explanation: "Recursive or iterative search by BST property."
          }
        ],
        company: ["TCS", "Wipro"],
        difficulty: "Easy"
      },
      {
        question: "Insert into a Binary Search Tree.",
        example: [
          {
            input: "root = [4,2,7,1,3], val = 5",
            output: "[4,2,7,1,3,5]",
            explanation: "Insert recursively at correct position."
          }
        ],
        company: ["Infosys"],
        difficulty: "Easy"
      },
      {
        question: "Delete Node in BST.",
        example: [
          {
            input: "root = [5,3,6,2,4,null,7], key = 3",
            output: "[5,4,6,2,null,null,7]",
            explanation: "Use inorder successor for replacement."
          }
        ],
        company: ["Accenture", "Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Lowest Common Ancestor in BST.",
        example: [
          {
            input: "root = [6,2,8,0,4,7,9,null,null,3,5], p=2, q=8",
            output: "6",
            explanation: "If p < root < q then root is LCA."
          }
        ],
        company: ["TCS", "Amazon"],
        difficulty: "Medium"
      },
      {
        question: "Validate if Binary Tree is BST.",
        example: [
          {
            input: "root = [2,1,3]",
            output: "true",
            explanation: "Inorder traversal should be sorted."
          }
        ],
        company: ["Wipro", "Infosys"],
        difficulty: "Easy"
      },
      {
        question: "Kth Smallest Element in BST.",
        example: [
          {
            input: "root = [3,1,4,null,2], k = 1",
            output: "1",
            explanation: "Do inorder traversal to count nodes."
          }
        ],
        company: ["Microsoft", "Amazon"],
        difficulty: "Medium"
      },
      {
        question: "Kth Largest Element in BST.",
        example: [
          {
            input: "root = [5,3,6,2,4,null,null,1], k = 2",
            output: "5",
            explanation: "Reverse inorder traversal."
          }
        ],
        company: ["Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Range Sum of BST.",
        example: [
          {
            input: "root=[10,5,15,3,7,null,18], low=7, high=15",
            output: "32",
            explanation: "DFS only valid range nodes."
          }
        ],
        company: ["Accenture"],
        difficulty: "Easy"
      },
      {
        question: "Convert Sorted Array to BST.",
        example: [
          {
            input: "nums = [-10,-3,0,5,9]",
            output: "Balanced BST",
            explanation: "Use middle element as root recursively."
          }
        ],
        company: ["TCS"],
        difficulty: "Easy"
      },
      {
        question: "Convert Sorted Linked List to BST.",
        example: [
          {
            input: "head = [-10,-3,0,5,9]",
            output: "Balanced BST",
            explanation: "Use slow-fast pointer to find mid as root."
          }
        ],
        company: ["Infosys"],
        difficulty: "Medium"
      },
      {
        question: "Find Inorder Successor in BST.",
        example: [
          {
            input: "root=[20,8,22,4,12,null,null,null,null,10,14], node=8",
            output: "10",
            explanation: "Leftmost node of right subtree."
          }
        ],
        company: ["Wipro", "Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Find Inorder Predecessor in BST.",
        example: [
          {
            input: "root=[20,8,22,4,12,null,null,null,null,10,14], node=12",
            output: "10",
            explanation: "Rightmost node of left subtree."
          }
        ],
        company: ["Accenture"],
        difficulty: "Medium"
      },
      {
        question: "Check if two BSTs are identical.",
        example: [
          {
            input: "root1=[2,1,3], root2=[2,1,3]",
            output: "true",
            explanation: "Recursive equality check."
          }
        ],
        company: ["TCS"],
        difficulty: "Easy"
      },
      {
        question: "Merge Two BSTs into a Balanced BST.",
        example: [
          {
            input: "BST1=[2,1,4], BST2=[1,0,3]",
            output: "[2,1,3,0,null,null,4]",
            explanation: "Inorder merge arrays then build BST."
          }
        ],
        company: ["Microsoft"],
        difficulty: "Hard"
      },
      {
        question: "Convert BST to Greater Tree.",
        example: [
          {
            input: "root=[4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]",
            output: "[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]",
            explanation: "Reverse inorder accumulation."
          }
        ],
        company: ["Amazon"],
        difficulty: "Medium"
      },
      {
        question: "Trim a BST.",
        example: [
          {
            input: "root=[1,0,2], low=1, high=2",
            output: "[1,null,2]",
            explanation: "Remove nodes outside range."
          }
        ],
        company: ["Infosys"],
        difficulty: "Medium"
      },
      {
        question: "Recover BST (two nodes swapped).",
        example: [
          {
            input: "root=[1,3,null,null,2]",
            output: "[3,1,null,null,2]",
            explanation: "Fix swapped inorder nodes."
          }
        ],
        company: ["Amazon"],
        difficulty: "Hard"
      },
      {
        question: "Count BST nodes within a given range.",
        example: [
          {
            input: "root=[10,5,50,1,40,100], low=5, high=45",
            output: "3",
            explanation: "Use inorder and count."
          }
        ],
        company: ["TCS"],
        difficulty: "Easy"
      },
      {
        question: "Find floor and ceil in BST.",
        example: [
          {
            input: "root=[8,4,12,2,6,10,14], key=5",
            output: "floor=4, ceil=6",
            explanation: "Track potential candidates."
          }
        ],
        company: ["Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Find LCA of deepest leaves in BST.",
        example: [
          {
            input: "root=[1,2,3,4,5]",
            output: "2",
            explanation: "DFS to deepest level and backtrack."
          }
        ],
        company: ["Accenture"],
        difficulty: "Medium"
      },
      {
        question: "Minimum Absolute Difference in BST.",
        example: [
          {
            input: "root=[4,2,6,1,3]",
            output: "1",
            explanation: "Inorder traversal to compute diffs."
          }
        ],
        company: ["Wipro"],
        difficulty: "Easy"
      },
      {
        question: "Find Mode in BST.",
        example: [
          {
            input: "root=[1,null,2,2]",
            output: "[2]",
            explanation: "Track frequency using inorder."
          }
        ],
        company: ["TCS"],
        difficulty: "Easy"
      },
      {
        question: "Find closest value in BST.",
        example: [
          {
            input: "root=[4,2,5,1,3], target=3.714",
            output: "4",
            explanation: "Traverse to nearest node."
          }
        ],
        company: ["Infosys"],
        difficulty: "Easy"
      },
      {
        question: "BST Iterator Implementation.",
        example: [
          {
            input: "BSTIterator it; it.next(); it.hasNext();",
            output: "Inorder elements",
            explanation: "Use stack for O(h) space."
          }
        ],
        company: ["Microsoft"],
        difficulty: "Medium"
      },
      {
        question: "Check if two BSTs are mirror.",
        example: [
          {
            input: "root1=[2,1,3], root2=[2,3,1]",
            output: "true",
            explanation: "Recursive mirror check."
          }
        ],
        company: ["Accenture"],
        difficulty: "Easy"
      },
      {
        question: "Convert BST to Doubly Linked List.",
        example: [
          {
            input: "root=[4,2,5,1,3]",
            output: "1<->2<->3<->4<->5",
            explanation: "Inorder traversal linking nodes."
          }
        ],
        company: ["Amazon"],
        difficulty: "Hard"
      },
      {
        question: "Largest BST Subtree in a Binary Tree.",
        example: [
          {
            input: "root=[10,5,15,1,8,null,7]",
            output: "3",
            explanation: "Check BST property recursively."
          }
        ],
        company: ["TCS", "Microsoft"],
        difficulty: "Hard"
      },
      {
        question: "Serialize and Deserialize BST.",
        example: [
          {
            input: "root=[2,1,3]",
            output: "Encoded String",
            explanation: "Preorder encoding."
          }
        ],
        company: ["Amazon"],
        difficulty: "Medium"
      },
      {
        question: "Maximum Sum BST in Binary Tree.",
        example: [
          {
            input: "root=[1,4,3,2,4,2,5,null,null,null,null,null,null,4,6]",
            output: "20",
            explanation: "Check BST at every node."
          }
        ],
        company: ["Microsoft"],
        difficulty: "Hard"
      },
      {
        question: "Find median of BST.",
        example: [
          {
            input: "root=[6,3,8,1,4,7,9]",
            output: "6",
            explanation: "Inorder traversal + median logic."
          }
        ],
        company: ["Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Print BST keys in given range.",
        example: [
          {
            input: "root=[20,8,22,4,12], low=10, high=22",
            output: "[12,20,22]",
            explanation: "Traverse valid range."
          }
        ],
        company: ["TCS"],
        difficulty: "Easy"
      },
      {
        question: "Find distance between two nodes in BST.",
        example: [
          {
            input: "root=[5,3,8,2,4,6,10], n1=2, n2=10",
            output: "4",
            explanation: "Find LCA and compute depths."
          }
        ],
        company: ["Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Check if BST contains dead end.",
        example: [
          {
            input: "root=[8,7,10,2,9,13]",
            output: "true",
            explanation: "If node.key == low==high."
          }
        ],
        company: ["Accenture"],
        difficulty: "Medium"
      },
      {
        question: "Find pairs with given sum in BST.",
        example: [
          {
            input: "root=[5,3,6,2,4,null,7], sum=9",
            output: "true",
            explanation: "Inorder + two pointer."
          }
        ],
        company: ["Infosys"],
        difficulty: "Easy"
      },
      {
        question: "Count nodes in BST within given range.",
        example: [
          {
            input: "root=[10,5,50,1,40,100], low=5, high=45",
            output: "3",
            explanation: "DFS with range filter."
          }
        ],
        company: ["TCS"],
        difficulty: "Easy"
      }
    ],
    graphs: [
      {
        question: "Represent Graph using Adjacency List and Matrix.",
        example: [
          {
            input: "n=4, edges=[[0,1],[0,2],[1,2],[2,3]]",
            output: "Adjacency List & Matrix",
            explanation: "Basic graph representation."
          }
        ],
        company: ["TCS", "Wipro"],
        difficulty: "Easy"
      },
      {
        question: "Depth First Search (DFS) Traversal.",
        example: [
          {
            input: "V=5, edges=[[0,1],[0,2],[1,3],[1,4]]",
            output: "[0,1,3,4,2]",
            explanation: "Recursive/iterative DFS."
          }
        ],
        company: ["Accenture"],
        difficulty: "Easy"
      },
      {
        question: "Breadth First Search (BFS) Traversal.",
        example: [
          {
            input: "V=5, edges=[[0,1],[0,2],[1,3],[1,4]]",
            output: "[0,1,2,3,4]",
            explanation: "Queue-based BFS."
          }
        ],
        company: ["Infosys"],
        difficulty: "Easy"
      },
      {
        question: "Detect Cycle in Undirected Graph (DFS/BFS).",
        example: [
          {
            input: "V=3, edges=[[0,1],[1,2],[2,0]]",
            output: "true",
            explanation: "If visited node revisited not parent."
          }
        ],
        company: ["Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Detect Cycle in Directed Graph (DFS + recursion stack).",
        example: [
          {
            input: "V=3, edges=[[0,1],[1,2],[2,0]]",
            output: "true",
            explanation: "Detect back edge using recursion stack."
          }
        ],
        company: ["Microsoft"],
        difficulty: "Medium"
      },
      {
        question: "Topological Sort (Kahn’s algorithm/DFS).",
        example: [
          {
            input: "V=6, edges=[[5,2],[5,0],[4,0],[4,1],[2,3],[3,1]]",
            output: "[5,4,2,3,1,0]",
            explanation: "Valid topological ordering."
          }
        ],
        company: ["Amazon"],
        difficulty: "Medium"
      },
      {
        question: "Check if Graph is Bipartite.",
        example: [
          {
            input: "V=4, edges=[[0,1],[0,3],[1,2],[2,3]]",
            output: "true",
            explanation: "Coloring using BFS/DFS."
          }
        ],
        company: ["TCS"],
        difficulty: "Medium"
      },
      {
        question: "Dijkstra’s Algorithm (Shortest Path from source).",
        example: [
          {
            input: "V=5, edges with weights",
            output: "Shortest distance array",
            explanation: "Greedy + priority queue."
          }
        ],
        company: ["Wipro", "Amazon"],
        difficulty: "Medium"
      },
      {
        question: "Bellman-Ford Algorithm (with negative edges).",
        example: [
          {
            input: "V=5, edges=[[0,1,5],[1,2,-2],[1,5,2]]",
            output: "Shortest distances",
            explanation: "Relax all edges V-1 times."
          }
        ],
        company: ["Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Floyd-Warshall Algorithm (All-Pairs Shortest Path).",
        example: [
          {
            input: "graph=[[0,5,INF,10],[INF,0,3,INF],[INF,INF,0,1],[INF,INF,INF,0]]",
            output: "Shortest matrix",
            explanation: "Dynamic programming approach."
          }
        ],
        company: ["Infosys"],
        difficulty: "Medium"
      },
      {
        question: "Prim’s Algorithm (MST).",
        example: [
          {
            input: "V=5, edges with weights",
            output: "Minimum Spanning Tree",
            explanation: "Greedy using priority queue."
          }
        ],
        company: ["Microsoft"],
        difficulty: "Medium"
      },
      {
        question: "Kruskal’s Algorithm (MST).",
        example: [
          {
            input: "V=4, edges=[[0,1,10],[0,2,6],[0,3,5],[2,3,4]]",
            output: "MST cost = 19",
            explanation: "Sort edges + DSU."
          }
        ],
        company: ["Amazon"],
        difficulty: "Medium"
      },
      {
        question: "Number of Islands (DFS/BFS).",
        example: [
          {
            input: "grid=[[1,1,0,0],[1,0,0,1],[0,0,1,1]]",
            output: "3",
            explanation: "Connected components in grid."
          }
        ],
        company: ["TCS", "Infosys"],
        difficulty: "Medium"
      },
      {
        question: "Rotten Oranges (BFS multi-source).",
        example: [
          {
            input: "grid=[[2,1,1],[1,1,0],[0,1,1]]",
            output: "4",
            explanation: "Time until all oranges rotten."
          }
        ],
        company: ["Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Word Ladder (BFS).",
        example: [
          {
            input: "begin=hit, end=cog, wordList=[hot,dot,dog,lot,log,cog]",
            output: "5",
            explanation: "BFS shortest transformation."
          }
        ],
        company: ["Amazon", "Microsoft"],
        difficulty: "Hard"
      },
      {
        question: "Course Schedule (Detect cycle in directed graph).",
        example: [
          {
            input: "numCourses=2, prerequisites=[[1,0]]",
            output: "true",
            explanation: "Topological sort possible."
          }
        ],
        company: ["Google", "Microsoft"],
        difficulty: "Medium"
      },
      {
        question: "Clone a Graph.",
        example: [
          {
            input: "Node connections with edges",
            output: "Cloned graph",
            explanation: "DFS/BFS + hashmap."
          }
        ],
        company: ["Amazon"],
        difficulty: "Medium"
      },
      {
        question: "Number of Connected Components (Union-Find).",
        example: [
          {
            input: "n=5, edges=[[0,1],[1,2],[3,4]]",
            output: "2",
            explanation: "DSU or DFS."
          }
        ],
        company: ["Deloitte"],
        difficulty: "Easy"
      },
      {
        question: "Find Bridges in Graph (Tarjan’s Algorithm).",
        example: [
          {
            input: "n=5, edges=[[1,0],[0,2],[2,1],[0,3],[3,4]]",
            output: "[[3,4],[0,3]]",
            explanation: "DFS discovery time."
          }
        ],
        company: ["Microsoft"],
        difficulty: "Hard"
      },
      {
        question: "Find Articulation Points in Graph.",
        example: [
          {
            input: "n=5, edges=[[1,0],[0,2],[2,1],[0,3],[3,4]]",
            output: "[0,3]",
            explanation: "DFS low time logic."
          }
        ],
        company: ["Amazon"],
        difficulty: "Hard"
      },
      {
        question: "Check if Path Exists between Two Nodes.",
        example: [
          {
            input: "n=3, edges=[[0,1],[1,2]], source=0, destination=2",
            output: "true",
            explanation: "DFS/BFS traversal."
          }
        ],
        company: ["Infosys"],
        difficulty: "Easy"
      },
      {
        question: "Find Eventual Safe States in Directed Graph.",
        example: [
          {
            input: "graph=[[1,2],[2,3],[5],[0],[5],[],[]]",
            output: "[2,4,5,6]",
            explanation: "Reverse graph + topo sort."
          }
        ],
        company: ["Amazon"],
        difficulty: "Medium"
      },
      {
        question: "Alien Dictionary (Topological Sort).",
        example: [
          {
            input: "words=[wrt, wrf, er, ett, rftt]",
            output: "wertf",
            explanation: "Build precedence graph."
          }
        ],
        company: ["Google"],
        difficulty: "Hard"
      },
      {
        question: "Find if Graph is Tree or Not.",
        example: [
          {
            input: "n=5, edges=[[0,1],[0,2],[0,3],[1,4]]",
            output: "true",
            explanation: "Check connected + no cycle."
          }
        ],
        company: ["TCS"],
        difficulty: "Easy"
      },
      {
        question: "Snake and Ladder Problem (Graph BFS).",
        example: [
          {
            input: "board size 30",
            output: "min dice throws",
            explanation: "Graph BFS from cell 1 to N."
          }
        ],
        company: ["Accenture"],
        difficulty: "Medium"
      },
      {
        question: "Minimum Spanning Tree using DSU.",
        example: [
          {
            input: "V=4, weighted edges",
            output: "MST weight",
            explanation: "Kruskal’s algorithm."
          }
        ],
        company: ["Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Find All Paths from Source to Target.",
        example: [
          {
            input: "graph=[[1,2],[3],[3],[]]",
            output: "[[0,1,3],[0,2,3]]",
            explanation: "DFS path building."
          }
        ],
        company: ["Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Critical Connections in Network (Bridges).",
        example: [
          {
            input: "n=4, connections=[[0,1],[1,2],[2,0],[1,3]]",
            output: "[[1,3]]",
            explanation: "Tarjan’s bridge finding."
          }
        ],
        company: ["Microsoft"],
        difficulty: "Hard"
      },
      {
        question: "Minimum Cost to Connect All Points (MST).",
        example: [
          {
            input: "points=[[0,0],[2,2],[3,10],[5,2],[7,0]]",
            output: "20",
            explanation: "Prim’s/Kruskal’s on complete graph."
          }
        ],
        company: ["Amazon"],
        difficulty: "Hard"
      },
      {
        question: "Check if Graph is Strongly Connected.",
        example: [
          {
            input: "graph directed",
            output: "true/false",
            explanation: "Kosaraju’s algorithm."
          }
        ],
        company: ["Infosys"],
        difficulty: "Medium"
      },
      {
        question: "Find Mother Vertex in Graph.",
        example: [
          {
            input: "V=7, edges=[[0,1],[0,2],[1,3],[4,1],[6,4],[5,6],[5,2],[6,0]]",
            output: "5",
            explanation: "DFS finishing time logic."
          }
        ],
        company: ["TCS"],
        difficulty: "Medium"
      },
      {
        question: "Find Shortest Path in Binary Maze.",
        example: [
          {
            input: "grid=[[1,0,0],[1,1,0],[0,1,1]], src=[0,0], dest=[2,2]",
            output: "4",
            explanation: "BFS shortest path in matrix."
          }
        ],
        company: ["Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Find Hamiltonian Path in Graph.",
        example: [
          {
            input: "n=4, edges",
            output: "true/false",
            explanation: "Backtracking."
          }
        ],
        company: ["Accenture"],
        difficulty: "Hard"
      },
      {
        question: "Travelling Salesman Problem (TSP).",
        example: [
          {
            input: "n=4, cost matrix",
            output: "Min cost path",
            explanation: "DP + bitmasking."
          }
        ],
        company: ["Microsoft", "Amazon"],
        difficulty: "Hard"
      },
      {
        question: "Find Shortest Path in DAG.",
        example: [
          {
            input: "V=6, edges DAG weighted",
            output: "Shortest distances",
            explanation: "Topo sort + relaxation."
          }
        ],
        company: ["Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Check if Graph has Eulerian Path/Circuit.",
        example: [
          {
            input: "V=5, edges with degrees",
            output: "true/false",
            explanation: "Check degree conditions."
          }
        ],
        company: ["TCS"],
        difficulty: "Medium"
      }
    ],
    "heap-priority-queue":[
    {
      question: "Find Kth largest element in an array.",
      example: [
        {
          input: "nums = [3,2,1,5,6,4], k = 2",
          output: "5",
          explanation: "Second largest element is 5."
        }
      ],
      company: ["TCS", "Wipro", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Find Kth smallest element in an array.",
      example: [
        {
          input: "nums = [7,10,4,3,20,15], k = 3",
          output: "7",
          explanation: "3rd smallest element is 7."
        }
      ],
      company: ["Infosys", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Merge K sorted arrays.",
      example: [
        {
          input: "[[1,4,5],[1,3,4],[2,6]]",
          output: "[1,1,2,3,4,4,5,6]",
          explanation: "Use min-heap to merge k sorted lists."
        }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Find top K frequent elements.",
      example: [
        {
          input: "nums = [1,1,1,2,2,3], k=2",
          output: "[1,2]",
          explanation: "1 appears 3 times, 2 appears 2 times."
        }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Find median from data stream.",
      example: [
        {
          input: "stream = [2,3,4]",
          output: "3",
          explanation: "Median is maintained using two heaps."
        }
      ],
      company: ["Microsoft", "Wipro"],
      difficulty: "Hard"
    },
    {
      question: "Connect ropes with minimum cost.",
      example: [
        {
          input: "ropes = [4,3,2,6]",
          output: "29",
          explanation: "Use min heap to connect ropes efficiently."
        }
      ],
      company: ["TCS", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Find K closest numbers to X.",
      example: [
        {
          input: "arr = [5,6,7,8,9], k=3, x=7",
          output: "[6,7,8]",
          explanation: "Closest numbers are selected."
        }
      ],
      company: ["Capgemini", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Sort a nearly sorted (k-sorted) array.",
      example: [
        {
          input: "arr = [6,5,3,2,8,10,9], k=3",
          output: "[2,3,5,6,8,9,10]",
          explanation: "Use min heap to sort efficiently."
        }
      ],
      company: ["TCS", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Find smallest range in K sorted lists.",
      example: [
        {
          input: "[[4,10,15,24,26],[0,9,12,20],[5,18,22,30]]",
          output: "[20,24]",
          explanation: "Smallest range covering at least one element from each list."
        }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Find K pairs with smallest sums.",
      example: [
        {
          input: "nums1=[1,7,11], nums2=[2,4,6], k=3",
          output: "[[1,2],[1,4],[1,6]]",
          explanation: "Heap keeps track of smallest pairs."
        }
      ],
      company: ["Capgemini", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Reorganize string so no adjacent characters are same.",
      example: [
        {
          input: "s = 'aab'",
          output: "aba",
          explanation: "Heap arranges by frequency."
        }
      ],
      company: ["Microsoft", "Infosys"],
      difficulty: "Hard"
    },
    {
      question: "Find Kth largest element in a stream.",
      example: [
        {
          input: "stream=[3,10,20,15,5], k=3",
          output: "10",
          explanation: "Maintain a min heap of size k."
        }
      ],
      company: ["Deloitte", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Task scheduler with cooldown period.",
      example: [
        {
          input: "tasks=['A','A','A','B','B','B'], n=2",
          output: "8",
          explanation: "Heap + queue manages task order."
        }
      ],
      company: ["Microsoft", "Wipro"],
      difficulty: "Hard"
    },
    {
      question: "Find Kth smallest element in matrix.",
      example: [
        {
          input: "matrix=[[1,5,9],[10,11,13],[12,13,15]], k=8",
          output: "13",
          explanation: "Use min heap across rows."
        }
      ],
      company: ["Infosys", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Find running median of stream.",
      example: [
        {
          input: "stream=[5,15,1,3]",
          output: "[5,10,5,4]",
          explanation: "Maintain two heaps for balance."
        }
      ],
      company: ["TCS", "Microsoft"],
      difficulty: "Hard"
    },
    {
      question: "Find maximum distinct elements after removing K elements.",
      example: [
        {
          input: "arr=[7,3,5,8,5,3,3], k=2",
          output: "3",
          explanation: "Heap stores frequencies."
        }
      ],
      company: ["Wipro", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Find K closest points to origin.",
      example: [
        {
          input: "points=[[1,3],[-2,2]], k=1",
          output: "[[-2,2]]",
          explanation: "Use max heap by distance."
        }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Rearrange characters by frequency.",
      example: [
        {
          input: "s='tree'",
          output: "eetr",
          explanation: "Heap sorts by frequency."
        }
      ],
      company: ["Capgemini", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Find top K frequent words.",
      example: [
        {
          input: "words=['i','love','leetcode','i','love','coding'], k=2",
          output: "['i','love']",
          explanation: "Heap by frequency and lexicographic order."
        }
      ],
      company: ["Microsoft", "Wipro"],
      difficulty: "Medium"
    },
    {
      question: "Find smallest number in stream.",
      example: [
        {
          input: "stream=[10,20,5,30]",
          output: "5",
          explanation: "Maintain min heap."
        }
      ],
      company: ["TCS", "Infosys"],
      difficulty: "Easy"
    },
    {
      question: "Find largest number in stream.",
      example: [
        {
          input: "stream=[10,20,5,30]",
          output: "30",
          explanation: "Maintain max heap."
        }
      ],
      company: ["Wipro", "Deloitte"],
      difficulty: "Easy"
    },
    {
      question: "Find sum between K1th and K2th smallest elements.",
      example: [
        {
          input: "arr=[1,3,5,11,12,15], K1=3, K2=6",
          output: "23",
          explanation: "Sum between 5 and 15 is 23."
        }
      ],
      company: ["TCS", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Find K most frequent numbers.",
      example: [
        {
          input: "arr=[1,1,1,2,2,3], k=2",
          output: "[1,2]",
          explanation: "Heap tracks top frequencies."
        }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Find minimum cost to hire K workers.",
      example: [
        {
          input: "quality=[10,20,5], wage=[70,50,30], k=2",
          output: "105",
          explanation: "Heap tracks wage/quality ratio."
        }
      ],
      company: ["Wipro", "Infosys"],
      difficulty: "Hard"
    },
    {
      question: "Find Kth largest element using heapify.",
      example: [
        {
          input: "arr=[3,2,3,1,2,4,5,5,6], k=4",
          output: "4",
          explanation: "Use max heap."
        }
      ],
      company: ["TCS", "Capgemini"],
      difficulty: "Medium"
    },
    {
      question: "Find Kth smallest fraction.",
      example: [
        {
          input: "arr=[1,2,3,5], k=3",
          output: "[2,5]",
          explanation: "Heap tracks smallest fractions."
        }
      ],
      company: ["Microsoft", "Deloitte"],
      difficulty: "Hard"
    },
    {
      question: "Find Kth largest sum of subarray.",
      example: [
        {
          input: "arr=[3,2], k=3",
          output: "2",
          explanation: "Heap keeps largest sums."
        }
      ],
      company: ["Capgemini", "Infosys"],
      difficulty: "Hard"
    },
    {
      question: "Find maximum product of k integers.",
      example: [
        {
          input: "arr=[1,10,-5,1,-100], k=3",
          output: "5000",
          explanation: "Heap stores max and min values."
        }
      ],
      company: ["Microsoft", "TCS"],
      difficulty: "Medium"
    },
    {
      question: "Find top K frequent elements in matrix.",
      example: [
        {
          input: "matrix=[[1,1],[2,3]], k=2",
          output: "[1,2]",
          explanation: "Heap tracks frequencies."
        }
      ],
      company: ["Wipro", "Mindtree"],
      difficulty: "Medium"
    },
    {
      question: "Find running maximum in stream.",
      example: [
        {
          input: "stream=[1,3,2,5]",
          output: "[1,3,3,5]",
          explanation: "Heap maintains current max."
        }
      ],
      company: ["TCS", "Capgemini"],
      difficulty: "Easy"
    },
    {
      question: "Find running minimum in stream.",
      example: [
        {
          input: "stream=[4,2,6,1]",
          output: "[4,2,2,1]",
          explanation: "Heap maintains current min."
        }
      ],
      company: ["Deloitte", "Wipro"],
      difficulty: "Easy"
    },
    {
      question: "Find largest triplet product.",
      example: [
        {
          input: "arr=[1,2,3,4]",
          output: "24",
          explanation: "Max product of three numbers."
        }
      ],
      company: ["Microsoft", "Infosys"],
      difficulty: "Medium"
    },
    {
      question: "Find maximum sum combination of two arrays.",
      example: [
        {
          input: "A=[1,4,2,3], B=[2,5,1,6], K=4",
          output: "[10,9,9,8]",
          explanation: "Heap tracks sum pairs."
        }
      ],
      company: ["Capgemini", "TCS"],
      difficulty: "Hard"
    },
    {
      question: "Find K smallest numbers.",
      example: [
        {
          input: "arr=[7,10,4,3,20,15], k=3",
          output: "[3,4,7]",
          explanation: "Use max heap of size k."
        }
      ],
      company: ["Wipro", "Microsoft"],
      difficulty: "Medium"
    },
    {
      question: "Find K largest numbers.",
      example: [
        {
          input: "arr=[1,23,12,9,30,2,50], k=3",
          output: "[50,30,23]",
          explanation: "Use min heap of size k."
        }
      ],
      company: ["Infosys", "Deloitte"],
      difficulty: "Medium"
    },
    {
      question: "Check if given array represents a max heap.",
      example: [
        {
          input: "arr=[90,15,10,7,12,2]",
          output: "true",
          explanation: "Each parent is greater than children."
        }
      ],
      company: ["TCS", "Wipro"],
      difficulty: "Easy"
    }
  ],
  "dynamic-programming": [
      {
        question: "0/1 Knapsack Problem: Given weights and values of items, find maximum value with weight limit W.",
        example: [
          {
            input: "weights = [1,3,4], values = [10,40,50], W = 6",
            output: "90",
            explanation: "Pick items with weight 3 and 4 for max value 40+50=90"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Unbounded Knapsack Problem: Items can be picked multiple times. Maximize value with weight W.",
        example: [
          {
            input: "weights = [1,3,4], values = [10,40,50], W = 6",
            output: "100",
            explanation: "Pick item with weight 3 twice for max value 40+40=80"
          }
        ],
        company: ["TCS", "Deloitte", "Infosys"],
        difficulty: "Medium"
      },
      {
        question: "Longest Common Subsequence: Find LCS of two strings.",
        example: [
          {
            input: "text1 = 'abcde', text2 = 'ace'",
            output: "3",
            explanation: "LCS is 'ace' of length 3"
          }
        ],
        company: ["Wipro", "Microsoft", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Longest Increasing Subsequence: Find length of LIS in array.",
        example: [
          {
            input: "nums = [10,9,2,5,3,7,101,18]",
            output: "4",
            explanation: "LIS is [2,3,7,101]"
          }
        ],
        company: ["TCS", "Infosys", "Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Coin Change Problem: Minimum coins to make amount N.",
        example: [
          {
            input: "coins = [1,2,5], amount = 11",
            output: "3",
            explanation: "11 = 5+5+1"
          }
        ],
        company: ["Microsoft", "TCS", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Edit Distance: Min steps to convert word1 to word2 using insert/delete/replace.",
        example: [
          {
            input: "word1 = 'horse', word2 = 'ros'",
            output: "3",
            explanation: "horse -> rorse -> rose -> ros"
          }
        ],
        company: ["Deloitte", "Infosys", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Word Break Problem: Check if string can be segmented into dictionary words.",
        example: [
          {
            input: "s = 'leetcode', wordDict = ['leet','code']",
            output: "true",
            explanation: "'leetcode' = 'leet' + 'code'"
          }
        ],
        company: ["TCS", "Wipro", "Microsoft"],
        difficulty: "Medium"
      },
      {
        question: "Minimum Jumps to Reach End: Find min jumps to reach last index of array.",
        example: [
          {
            input: "nums = [2,3,1,1,4]",
            output: "2",
            explanation: "Jump from 0->1->4"
          }
        ],
        company: ["Infosys", "Deloitte", "TCS"],
        difficulty: "Medium"
      },
      {
        question: "Maximum Sum Increasing Subsequence",
        example: [
          {
            input: "nums = [1,101,2,3,100,4,5]",
            output: "106",
            explanation: "1 + 2 + 3 + 100 = 106"
          }
        ],
        company: ["Microsoft", "Wipro", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Matrix Chain Multiplication: Minimize multiplication cost for matrix chain.",
        example: [
          {
            input: "arr = [40,20,30,10,30]",
            output: "26000",
            explanation: "Optimal order is ((A1(A2A3))A4)"
          }
        ],
        company: ["TCS", "Infosys", "Deloitte"],
        difficulty: "Hard"
      },
      {
        question: "Egg Dropping Problem: Min attempts to find critical floor.",
        example: [
          {
            input: "eggs = 2, floors = 10",
            output: "4",
            explanation: "Optimal strategy needs 4 attempts"
          }
        ],
        company: ["Microsoft", "TCS", "Wipro"],
        difficulty: "Hard"
      },
      {
        question: "Partition Equal Subset Sum",
        example: [
          {
            input: "nums = [1,5,11,5]",
            output: "true",
            explanation: "Subset [1,5,5] = 11"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Subset Sum Problem",
        example: [
          {
            input: "nums = [3,34,4,12,5,2], sum = 9",
            output: "true",
            explanation: "Subset [4,5] = 9"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Palindrome Partitioning",
        example: [
          {
            input: "s = 'aab'",
            output: "1",
            explanation: "Partition as 'aa'|'b'"
          }
        ],
        company: ["Deloitte", "Infosys", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Wildcard Matching",
        example: [
          {
            input: "s = 'aa', p = 'a*'",
            output: "true",
            explanation: "'*' matches zero or more of any char"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Hard"
      },
      {
        question: "Maximum Product Subarray",
        example: [
          {
            input: "nums = [2,3,-2,4]",
            output: "6",
            explanation: "Subarray [2,3] = 6"
          }
        ],
        company: ["Infosys", "Mindtree", "Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Minimum Path Sum in Grid",
        example: [
          {
            input: "grid = [[1,3,1],[1,5,1],[4,2,1]]",
            output: "7",
            explanation: "Path 1→3→1→1→1"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Unique Paths in Grid",
        example: [
          {
            input: "m = 3, n = 7",
            output: "28",
            explanation: "Number of unique paths from top-left to bottom-right"
          }
        ],
        company: ["Deloitte", "Infosys", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Coin Change 2: Count ways to make amount",
        example: [
          {
            input: "amount = 5, coins = [1,2,5]",
            output: "4",
            explanation: "Ways: [1,1,1,1,1],[1,1,1,2],[1,2,2],[5]"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Decode Ways",
        example: [
          {
            input: "s = '226'",
            output: "3",
            explanation: "Decode as 'BZ', 'VF', 'BBF'"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Interleaving String",
        example: [
          {
            input: "s1 = 'aab', s2 = 'axy', s3 = 'aaxaby'",
            output: "true",
            explanation: "s3 can be formed by interleaving s1 and s2"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Hard"
      },
      {
        question: "Burst Balloons",
        example: [
          {
            input: "nums = [3,1,5,8]",
            output: "167",
            explanation: "Max coins by bursting in optimal order"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Hard"
      },
      {
        question: "Maximal Square",
        example: [
          {
            input: "matrix = [['1','0','1','0'],['1','0','1','1'],['1','1','1','1']]",
            output: "4",
            explanation: "Largest square of 1s has area 2*2=4"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Minimum Cost Path",
        example: [
          {
            input: "cost = [[1,2,3],[4,8,2],[1,5,3]]",
            output: "8",
            explanation: "Optimal path 1→2→2→3"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Regular Expression Matching",
        example: [
          {
            input: "s = 'aa', p = 'a*'",
            output: "true",
            explanation: "'*' matches zero or more a's"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Hard"
      },
      {
        question: "Largest Divisible Subset",
        example: [
          {
            input: "nums = [1,2,3]",
            output: "[1,2]",
            explanation: "Subset where each pair divides"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Word Squares",
        example: [
          {
            input: "words = ['area','lead','wall','lady','ball']",
            output: "[['wall','area','lead','lady']]",
            explanation: "Form word square from given words"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Hard"
      },
      {
        question: "Max Sum of Rectangle No Larger Than K",
        example: [
          {
            input: "matrix = [[1,0,1],[0,-2,3]], k = 2",
            output: "2",
            explanation: "Sum of rectangle ≤ 2"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Hard"
      },
      {
        question: "Cherry Pickup",
        example: [
          {
            input: "grid = [[0,1,-1],[1,0,-1],[1,1,1]]",
            output: "5",
            explanation: "Max cherries collected"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Hard"
      },
      {
        question: "Distinct Subsequences",
        example: [
          {
            input: "s = 'rabbbit', t = 'rabbit'",
            output: "3",
            explanation: "Number of ways to form t from s"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Palindrome Partitioning II",
        example: [
          {
            input: "s = 'aab'",
            output: "1",
            explanation: "Min cuts needed: 1"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Hard"
      },
      {
        question: "Max Profit in Job Scheduling",
        example: [
          {
            input: "startTime = [1,2,3,3], endTime=[3,4,5,6], profit=[50,10,40,70]",
            output: "120",
            explanation: "Pick jobs 1 and 4 for max profit"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Stone Game",
        example: [
          {
            input: "piles = [5,3,4,5]",
            output: "true",
            explanation: "First player can win with optimal moves"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Hard"
      },
      {
        question: "Distinct Islands",
        example: [
          {
            input: "grid = [[1,1,0,0],[1,1,0,0],[0,0,1,1]]",
            output: "2",
            explanation: "Two distinct islands shapes"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Maximum Length of Repeated Subarray",
        example: [
          {
            input: "nums1 = [1,2,3,2,1], nums2 = [3,2,1,4,7]",
            output: "3",
            explanation: "Longest repeated subarray: [3,2,1]"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Count Number of Palindromic Substrings",
        example: [
          {
            input: "s = 'aaa'",
            output: "6",
            explanation: "All palindromic substrings counted"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Medium"
      }
    ],
    graphs: [
      {
        question: "Find if a path exists between two nodes in an undirected graph.",
        example: [
          {
            input: "n = 3, edges = [[0,1],[1,2],[2,0]], start = 0, end = 2",
            output: "true",
            explanation: "Path exists from 0 -> 2"
          }
        ],
        company: ["TCS", "Infosys", "Wipro"],
        difficulty: "Easy"
      },
      {
        question: "Number of Islands: Count islands in a 2D grid of 0s and 1s.",
        example: [
          {
            input: "grid = [[1,1,0],[0,1,0],[0,0,1]]",
            output: "2",
            explanation: "Two separate islands"
          }
        ],
        company: ["Microsoft", "Deloitte", "TCS"],
        difficulty: "Medium"
      },
      {
        question: "Clone an Undirected Graph.",
        example: [
          {
            input: "Graph with 4 nodes and edges [[1,2],[2,3],[3,4],[4,1]]",
            output: "Cloned graph identical to input graph",
            explanation: "Each node and its neighbors copied"
          }
        ],
        company: ["Wipro", "Microsoft", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Detect cycle in an undirected graph using BFS/DFS.",
        example: [
          {
            input: "n=3, edges=[[0,1],[1,2],[2,0]]",
            output: "true",
            explanation: "Cycle exists among nodes 0-1-2"
          }
        ],
        company: ["Infosys", "TCS", "Deloitte"],
        difficulty: "Medium"
      },
      {
        question: "Detect cycle in a directed graph using DFS.",
        example: [
          {
            input: "n=3, edges=[[0,1],[1,2],[2,0]]",
            output: "true",
            explanation: "Directed cycle 0->1->2->0"
          }
        ],
        company: ["Microsoft", "Wipro", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Topological Sort of a Directed Graph.",
        example: [
          {
            input: "n=6, edges=[[5,2],[5,0],[4,0],[4,1],[2,3],[3,1]]",
            output: "[5,4,2,3,1,0]",
            explanation: "One valid topological order"
          }
        ],
        company: ["TCS", "Deloitte", "Infosys"],
        difficulty: "Medium"
      },
      {
        question: "Course Schedule: Check if all courses can be finished (cycle detection in directed graph).",
        example: [
          {
            input: "numCourses = 2, prerequisites=[[1,0]]",
            output: "true",
            explanation: "No cycle, possible to finish all"
          }
        ],
        company: ["Microsoft", "TCS", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Course Schedule II: Return order of courses to be finished.",
        example: [
          {
            input: "numCourses=4, prerequisites=[[1,0],[2,0],[3,1],[3,2]]",
            output: "[0,1,2,3]",
            explanation: "One possible valid order"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Find number of connected components in an undirected graph.",
        example: [
          {
            input: "n=5, edges=[[0,1],[1,2],[3,4]]",
            output: "2",
            explanation: "Two separate connected components"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Easy"
      },
      {
        question: "Shortest Path in Unweighted Graph using BFS.",
        example: [
          {
            input: "n=6, edges=[[0,1],[0,2],[1,3],[2,3],[3,4],[4,5]], start=0, end=5",
            output: "3",
            explanation: "Shortest path length is 0->2->3->5"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Easy"
      },
      {
        question: "Dijkstra’s Algorithm: Shortest path in weighted graph.",
        example: [
          {
            input: "graph=[[0,4,0,0,0,0],[4,0,8,0,0,0],[0,8,0,7,0,4],[0,0,7,0,9,14],[0,0,0,9,0,10],[0,0,4,14,10,0]], src=0",
            output: "[0,4,12,19,21,11]",
            explanation: "Shortest distances from node 0"
          }
        ],
        company: ["Microsoft", "TCS", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Bellman-Ford Algorithm: Detect negative cycle.",
        example: [
          {
            input: "n=5, edges=[[0,1,-1],[0,2,4],[1,2,3],[1,3,2],[1,4,2],[3,2,5],[3,1,1],[4,3,-3]], src=0",
            output: "Shortest distances or negative cycle detected",
            explanation: "Detects negative weight cycle"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Floyd-Warshall Algorithm: All pairs shortest path.",
        example: [
          {
            input: "matrix=[[0,5,INF,10],[INF,0,3,INF],[INF,INF,0,1],[INF,INF,INF,0]]",
            output: "[[0,5,8,9],[INF,0,3,4],[INF,INF,0,1],[INF,INF,INF,0]]",
            explanation: "Shortest paths computed"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Kruskal’s Algorithm: Minimum Spanning Tree (MST).",
        example: [
          {
            input: "n=4, edges=[[0,1,10],[0,2,6],[0,3,5],[1,3,15],[2,3,4]]",
            output: "MST weight = 19",
            explanation: "Edges (2-3,0-3,0-1)"
          }
        ],
        company: ["Deloitte", "Infosys", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Prim’s Algorithm: Minimum Spanning Tree.",
        example: [
          {
            input: "n=5, edges=[[0,1,2],[0,3,6],[1,2,3],[1,3,8],[1,4,5],[2,4,7],[3,4,9]]",
            output: "MST weight = 16",
            explanation: "Optimal MST edges chosen"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Find Bridges in Graph (Tarjan’s Algorithm).",
        example: [
          {
            input: "n=5, edges=[[1,0],[0,2],[2,1],[0,3],[3,4]]",
            output: "[[3,4],[0,3]]",
            explanation: "Removing these edges increases components"
          }
        ],
        company: ["Microsoft", "Infosys", "Deloitte"],
        difficulty: "Hard"
      },
      {
        question: "Find Articulation Points in Graph.",
        example: [
          {
            input: "n=5, edges=[[0,1],[1,2],[2,0],[1,3],[3,4]]",
            output: "[1,3]",
            explanation: "Removing these disconnects graph"
          }
        ],
        company: ["TCS", "Wipro", "Mindtree"],
        difficulty: "Hard"
      },
      {
        question: "Check if Graph is Bipartite.",
        example: [
          {
            input: "n=4, edges=[[0,1],[0,3],[1,2],[2,3]]",
            output: "true",
            explanation: "Graph can be colored with 2 colors"
          }
        ],
        company: ["Infosys", "Deloitte", "TCS"],
        difficulty: "Medium"
      },
      {
        question: "Alien Dictionary (Topological Sort with characters).",
        example: [
          {
            input: "words=['baa','abcd','abca','cab','cad']",
            output: "bdac",
            explanation: "Order of characters from alien dictionary"
          }
        ],
        company: ["Microsoft", "Wipro", "Mindtree"],
        difficulty: "Hard"
      },
      {
        question: "Word Ladder: Transform beginWord to endWord with minimum steps.",
        example: [
          {
            input: "begin='hit', end='cog', wordList=['hot','dot','dog','lot','log','cog']",
            output: "5",
            explanation: "hit->hot->dot->dog->cog"
          }
        ],
        company: ["TCS", "Deloitte", "Infosys"],
        difficulty: "Medium"
      },
      {
        question: "Rotting Oranges: Minimum time to rot all oranges in grid.",
        example: [
          {
            input: "grid=[[2,1,1],[1,1,0],[0,1,1]]",
            output: "4",
            explanation: "All oranges rot in 4 minutes"
          }
        ],
        company: ["Microsoft", "Wipro", "TCS"],
        difficulty: "Medium"
      },
      {
        question: "Pacific Atlantic Water Flow: Cells where water can flow to both oceans.",
        example: [
          {
            input: "matrix=[[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]",
            output: "List of coordinates",
            explanation: "Cells that reach both oceans"
          }
        ],
        company: ["Deloitte", "Infosys", "Mindtree"],
        difficulty: "Hard"
      },
      {
        question: "Surrounded Regions: Capture regions surrounded by X.",
        example: [
          {
            input: "board=[[X,X,X,X],[X,O,O,X],[X,X,O,X],[X,O,X,X]]",
            output: "[[X,X,X,X],[X,X,X,X],[X,X,X,X],[X,O,X,X]]",
            explanation: "Middle region converted to X"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Snake and Ladder (minimum dice throws).",
        example: [
          {
            input: "Board with ladders=[(2,21)], snakes=[(20,10)], target=30",
            output: "Min dice throws = 3",
            explanation: "Reach 30 in optimal throws"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Graph Coloring Problem.",
        example: [
          {
            input: "n=4, edges=[[0,1],[0,2],[1,2],[2,3]], m=3",
            output: "true",
            explanation: "Graph can be colored using 3 colors"
          }
        ],
        company: ["Microsoft", "TCS", "Wipro"],
        difficulty: "Hard"
      },
      {
        question: "Find Hamiltonian Path in Graph.",
        example: [
          {
            input: "n=4, edges=[[0,1],[1,2],[2,3],[3,0]]",
            output: "true",
            explanation: "Hamiltonian cycle exists"
          }
        ],
        company: ["Deloitte", "Infosys", "Mindtree"],
        difficulty: "Hard"
      },
      {
        question: "Find Eulerian Path in Graph.",
        example: [
          {
            input: "n=4, edges=[[0,1],[1,2],[2,3]]",
            output: "true",
            explanation: "Path visits every edge exactly once"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Hard"
      },
      {
        question: "Check if all nodes can reach each other (Strongly Connected Components).",
        example: [
          {
            input: "n=5, edges=[[0,1],[1,2],[2,0],[0,3],[3,4]]",
            output: "false",
            explanation: "Graph is not strongly connected"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Hard"
      },
      {
        question: "Kosaraju’s Algorithm: Count Strongly Connected Components.",
        example: [
          {
            input: "n=5, edges=[[1,0],[0,2],[2,1],[0,3],[3,4]]",
            output: "3",
            explanation: "Three strongly connected components"
          }
        ],
        company: ["Microsoft", "TCS", "Wipro"],
        difficulty: "Hard"
      },
      {
        question: "Check if path exists in Maze (DFS/BFS).",
        example: [
          {
            input: "maze=[[0,0,1,0],[0,0,0,0],[0,0,0,1],[1,0,0,0]], start=[0,0], end=[3,3]",
            output: "true",
            explanation: "Path exists from start to end"
          }
        ],
        company: ["Deloitte", "Infosys", "Mindtree"],
        difficulty: "Easy"
      },
      {
        question: "Minimum Spanning Tree using Union-Find (Disjoint Set).",
        example: [
          {
            input: "n=4, edges=[[0,1,10],[0,2,6],[0,3,5],[1,3,15],[2,3,4]]",
            output: "MST weight = 19",
            explanation: "Using union-find to detect cycles"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Reconstruct Itinerary from Tickets.",
        example: [
          {
            input: "tickets=[['MUC','LHR'],['JFK','MUC'],['SFO','SJC'],['LHR','SFO']]",
            output: "['JFK','MUC','LHR','SFO','SJC']",
            explanation: "Lexicographically smallest itinerary"
          }
        ],
        company: ["Infosys", "Deloitte", "Mindtree"],
        difficulty: "Hard"
      },
      {
        question: "Find Celebrity Problem (Graph-based).",
        example: [
          {
            input: "n=3, knows(i,j) matrix",
            output: "Celebrity index",
            explanation: "Celebrity knows nobody but is known by everyone"
          }
        ],
        company: ["Microsoft", "TCS", "Wipro"],
        difficulty: "Medium"
      },
      {
        question: "Find Minimum Height Trees (Centroids of graph).",
        example: [
          {
            input: "n=4, edges=[[1,0],[1,2],[1,3]]",
            output: "[1]",
            explanation: "Node 1 is centroid"
          }
        ],
        company: ["Deloitte", "Infosys", "Mindtree"],
        difficulty: "Medium"
      },
      {
        question: "Check if Graph is Tree.",
        example: [
          {
            input: "n=5, edges=[[0,1],[0,2],[0,3],[1,4]]",
            output: "true",
            explanation: "Graph is connected and has no cycles"
          }
        ],
        company: ["TCS", "Microsoft", "Wipro"],
        difficulty: "Easy"
      }
    ],
 "greedy-algorithms":[
  {
    question: "Activity Selection Problem",
    example: [
      {
        input: "start=[1,3,0,5,8,5], end=[2,4,6,7,9,9]",
        output: "4",
        explanation: "Max 4 activities can be performed."
      }
    ],
    company: ["TCS", "Infosys", "Wipro"],
    difficulty: "Medium"
  },
  {
    question: "Job Sequencing Problem",
    example: [
      {
        input: "Jobs=[(100,2),(19,1),(27,2),(25,1),(15,3)]",
        output: "142",
        explanation: "Max profit by scheduling jobs."
      }
    ],
    company: ["Microsoft", "Deloitte"],
    difficulty: "Hard"
  },
  {
    question: "Minimum Number of Platforms Required for Trains",
    example: [
      {
        input: "arr=[9:00,9:40,9:50,11:00,15:00,18:00], dep=[9:10,12:00,11:20,11:30,19:00,20:00]",
        output: "3",
        explanation: "At least 3 platforms needed."
      }
    ],
    company: ["Infosys", "Capgemini"],
    difficulty: "Medium"
  },
  {
    question: "Huffman Coding",
    example: [
      {
        input: "chars=[a,b,c,d,e,f], freq=[5,9,12,13,16,45]",
        output: "Codes assigned using Huffman tree",
        explanation: "Used for data compression."
      }
    ],
    company: ["Microsoft", "Wipro"],
    difficulty: "Hard"
  },
  {
    question: "Fractional Knapsack Problem",
    example: [
      {
        input: "values=[60,100,120], weights=[10,20,30], W=50",
        output: "240",
        explanation: "Take 10+20+20 fraction = 240."
      }
    ],
    company: ["TCS", "Deloitte"],
    difficulty: "Medium"
  },
  {
    question: "Minimum Coins to Make a Value",
    example: [
      {
        input: "coins=[1,2,5,10,20,50,100,500,1000], V=93",
        output: "[50,20,20,2,1]",
        explanation: "Greedy selects largest coins."
      }
    ],
    company: ["Wipro", "Infosys"],
    difficulty: "Easy"
  },
  {
    question: "Gas Station Circular Tour",
    example: [
      {
        input: "gas=[1,2,3,4,5], cost=[3,4,5,1,2]",
        output: "3",
        explanation: "Start at index 3 for complete tour."
      }
    ],
    company: ["Microsoft", "Deloitte"],
    difficulty: "Medium"
  },
  {
    question: "Candy Distribution Problem",
    example: [
      {
        input: "ratings=[1,0,2]",
        output: "5",
        explanation: "Each child gets minimum 1 candy."
      }
    ],
    company: ["TCS", "Wipro"],
    difficulty: "Medium"
  },
  {
    question: "Lemonade Change",
    example: [
      {
        input: "bills=[5,5,5,10,20]",
        output: "true",
        explanation: "Can give correct change to all."
      }
    ],
    company: ["Infosys", "Capgemini"],
    difficulty: "Easy"
  },
  {
    question: "Non-Overlapping Intervals",
    example: [
      {
        input: "[[1,2],[2,3],[3,4],[1,3]]",
        output: "1",
        explanation: "Remove minimum intervals."
      }
    ],
    company: ["Microsoft", "Deloitte"],
    difficulty: "Medium"
  },
  {
    question: "Assign Cookies",
    example: [
      {
        input: "g=[1,2,3], s=[1,1]",
        output: "1",
        explanation: "Max 1 child can be content."
      }
    ],
    company: ["Wipro", "TCS"],
    difficulty: "Easy"
  },
  {
    question: "Minimum Cost to Connect Sticks",
    example: [
      {
        input: "sticks=[2,4,3]",
        output: "14",
        explanation: "Greedy picks smallest two sticks first."
      }
    ],
    company: ["Microsoft", "Infosys"],
    difficulty: "Medium"
  },
  {
    question: "Patching Array (Make Array Sum to n)",
    example: [
      {
        input: "nums=[1,3], n=6",
        output: "1",
        explanation: "Add number 2."
      }
    ],
    company: ["Deloitte", "Capgemini"],
    difficulty: "Hard"
  },
  {
    question: "Minimum Spanning Tree (Prim’s Algorithm)",
    example: [
      {
        input: "graph with 4 vertices",
        output: "MST weight = 19",
        explanation: "Select minimum edges without cycle."
      }
    ],
    company: ["Microsoft", "TCS"],
    difficulty: "Medium"
  },
  {
    question: "Minimum Spanning Tree (Kruskal’s Algorithm)",
    example: [
      {
        input: "graph with edges",
        output: "MST weight",
        explanation: "Sort edges and apply union-find."
      }
    ],
    company: ["Infosys", "Wipro"],
    difficulty: "Medium"
  },
  {
    question: "Gas Station (Leetcode 134)",
    example: [
      {
        input: "gas=[2,3,4], cost=[3,4,3]",
        output: "-1",
        explanation: "No valid starting point."
      }
    ],
    company: ["Deloitte", "Capgemini"],
    difficulty: "Medium"
  },
  {
    question: "Minimum Number of Arrows to Burst Balloons",
    example: [
      {
        input: "[[10,16],[2,8],[1,6],[7,12]]",
        output: "2",
        explanation: "Two arrows can burst all balloons."
      }
    ],
    company: ["Microsoft", "TCS"],
    difficulty: "Medium"
  },
  {
    question: "Jump Game",
    example: [
      {
        input: "nums=[2,3,1,1,4]",
        output: "true",
        explanation: "Can reach last index."
      }
    ],
    company: ["Wipro", "Infosys"],
    difficulty: "Medium"
  },
  {
    question: "Jump Game II (Minimum Jumps)",
    example: [
      {
        input: "nums=[2,3,1,1,4]",
        output: "2",
        explanation: "Jump 2 -> 4."
      }
    ],
    company: ["Deloitte", "Microsoft"],
    difficulty: "Medium"
  },
  {
    question: "Boats to Save People",
    example: [
      {
        input: "people=[3,2,2,1], limit=3",
        output: "3",
        explanation: "Use greedy pairing."
      }
    ],
    company: ["TCS", "Capgemini"],
    difficulty: "Medium"
  },
  {
    question: "Gas Station Circular Check",
    example: [
      {
        input: "gas=[1,2,3], cost=[2,2,2]",
        output: "-1",
        explanation: "Not possible to complete circuit."
      }
    ],
    company: ["Wipro", "Infosys"],
    difficulty: "Medium"
  },
  {
    question: "Minimum Taps to Water Garden",
    example: [
      {
        input: "n=5, ranges=[3,4,1,1,0,0]",
        output: "1",
        explanation: "Only tap 1 needed."
      }
    ],
    company: ["Microsoft", "Deloitte"],
    difficulty: "Hard"
  },
  {
    question: "Gas Station (Different Variation)",
    example: [
      {
        input: "gas=[5,1,2,3,4], cost=[4,4,1,5,1]",
        output: "4",
        explanation: "Start from index 4."
      }
    ],
    company: ["TCS", "Capgemini"],
    difficulty: "Medium"
  },
  {
    question: "Largest Number from Array",
    example: [
      {
        input: "[3,30,34,5,9]",
        output: "9534330",
        explanation: "Sort with custom comparator."
      }
    ],
    company: ["Infosys", "Microsoft"],
    difficulty: "Medium"
  },
  {
    question: "Minimum Interval to Include Each Query",
    example: [
      {
        input: "intervals=[[1,4],[2,4],[3,6]], queries=[2,3,4,5]",
        output: "[3,3,1,4]",
        explanation: "Use heap + greedy selection."
      }
    ],
    company: ["Deloitte", "Wipro"],
    difficulty: "Hard"
  },
  {
    question: "Minimum Cost to Hire K Workers",
    example: [
      {
        input: "quality=[10,20,5], wage=[70,50,30], k=2",
        output: "105",
        explanation: "Greedy on ratio wage/quality."
      }
    ],
    company: ["Microsoft", "Capgemini"],
    difficulty: "Hard"
  },
  {
    question: "Meeting Rooms II",
    example: [
      {
        input: "[[0,30],[5,10],[15,20]]",
        output: "2",
        explanation: "Need 2 rooms."
      }
    ],
    company: ["Infosys", "TCS"],
    difficulty: "Medium"
  },
  {
    question: "Course Schedule III",
    example: [
      {
        input: "courses=[[100,200],[200,1300],[1000,1250],[2000,3200]]",
        output: "3",
        explanation: "Max 3 courses can be taken."
      }
    ],
    company: ["Microsoft", "Deloitte"],
    difficulty: "Hard"
  },
  {
    question: "Minimum Lights to Activate",
    example: [
      {
        input: "A=[0,0,1,1,1,0,0,1], B=3",
        output: "2",
        explanation: "Activate minimum lights to cover."
      }
    ],
    company: ["TCS", "Infosys"],
    difficulty: "Medium"
  },
  {
    question: "Gas Station (Greedy Balance Method)",
    example: [
      {
        input: "gas=[3,3,4], cost=[3,4,4]",
        output: "-1",
        explanation: "Not enough fuel."
      }
    ],
    company: ["Wipro", "Capgemini"],
    difficulty: "Medium"
  },
  {
    question: "Minimum Operations to Make Array Equal",
    example: [
      {
        input: "n=3",
        output: "2",
        explanation: "Operations needed to equalize array."
      }
    ],
    company: ["Deloitte", "Infosys"],
    difficulty: "Easy"
  },
  {
    question: "Reduce Array Size to Half",
    example: [
      {
        input: "arr=[3,3,3,3,5,5,5,2,2,7]",
        output: "2",
        explanation: "Remove 2 sets of numbers."
      }
    ],
    company: ["Microsoft", "TCS"],
    difficulty: "Medium"
  },
  {
    question: "Minimum Moves to Equal Array Elements II",
    example: [
      {
        input: "nums=[1,2,3]",
        output: "2",
        explanation: "Move towards median."
      }
    ],
    company: ["Wipro", "Capgemini"],
    difficulty: "Medium"
  },
  {
    question: "Minimize Maximum Pair Sum",
    example: [
      {
        input: "nums=[3,5,2,3]",
        output: "7",
        explanation: "Greedy pairing minimizes max sum."
      }
    ],
    company: ["Deloitte", "Infosys"],
    difficulty: "Easy"
  },
  {
    question: "Gas Station Circuit Completion Check",
    example: [
      {
        input: "gas=[2,4], cost=[3,4]",
        output: "-1",
        explanation: "Not possible."
      }
    ],
    company: ["TCS", "Wipro"],
    difficulty: "Medium"
  },
  {
    question: "Meeting Rooms I",
    example: [
      {
        input: "[[0,30],[5,10],[15,20]]",
        output: "false",
        explanation: "Cannot attend all meetings."
      }
    ],
    company: ["Infosys", "Microsoft"],
    difficulty: "Easy"
  }
],

};


export default dsaQuestions;