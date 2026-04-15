import 'dotenv/config';
import mongoose from 'mongoose';
import { Question } from './models/Question.js';

let seedQuestions = [
  {
    "title": "Count Digits",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/count-digits-that-divide-a-number/"
  },
  {
    "title": "Reverse a Number",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/reverse-integer/"
  },
  {
    "title": "Check Palindrome",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/palindrome-number/"
  },
  {
    "title": "GCD / HCF",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-greatest-common-divisor-of-array/"
  },
  {
    "title": "Armstrong Numbers",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/armstrong-number/"
  },
  {
    "title": "Print all Divisors",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-divisors-of-each-number/"
  },
  {
    "title": "Check for Prime",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/count-primes/"
  },
  {
    "title": "Reverse an Array",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/reverse-string/"
  },
  {
    "title": "Check if a String is Palindrome or Not",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/valid-palindrome/"
  },
  {
    "title": "Fibonacci Number",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/fibonacci-number/"
  },
  {
    "title": "Find the Highest/Lowest Frequency Element",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/highest-frequency-element-after-operations/"
  },
  {
    "title": "Selection Sort",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/sort-an-array/"
  },
  {
    "title": "Bubble Sort",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/sort-an-array/"
  },
  {
    "title": "Insertion Sort",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/sort-an-array/"
  },
  {
    "title": "Merge Sort",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/sort-an-array/"
  },
  {
    "title": "Recursive Bubble Sort",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/sort-an-array/"
  },
  {
    "title": "Recursive Insertion Sort",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/sort-an-array/"
  },
  {
    "title": "Quick Sort",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/sort-an-array/"
  },
  {
    "title": "Largest Element in an Array",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-the-largest-element-in-an-array/"
  },
  {
    "title": "Second Largest Element in an Array without Sorting",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/second-largest-digit-in-a-string/"
  },
  {
    "title": "Check if the Array is Sorted",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/"
  },
  {
    "title": "Remove Duplicates from Sorted Array",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/"
  },
  {
    "title": "Left Rotate an Array by One Place",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/rotate-array/"
  },
  {
    "title": "Rotate Array by K Elements",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/rotate-array/"
  },
  {
    "title": "Move Zeros to End",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/move-zeroes/"
  },
  {
    "title": "Linear Search",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/"
  },
  {
    "title": "Find the Union",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/union-of-two-arrays/"
  },
  {
    "title": "Find Missing Number in an Array",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/missing-number/"
  },
  {
    "title": "Maximum Consecutive Ones",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/max-consecutive-ones/"
  },
  {
    "title": "Find the Number that Appears Once, Others Appear Twice",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/single-number/"
  },
  {
    "title": "Longest Subarray with Given Sum K (Positives)",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/longest-subarray-with-sum-at-most-k/"
  },
  {
    "title": "Longest Subarray with Sum K (Positives + Negatives)",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/"
  },
  {
    "title": "2Sum Problem",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/two-sum/"
  },
  {
    "title": "Sort an Array of 0s, 1s, and 2s",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/sort-colors/"
  },
  {
    "title": "Majority Element (>N/2 times)",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/majority-element/"
  },
  {
    "title": "Kadane's Algorithm  Maximum Subarray Sum",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/maximum-subarray/"
  },
  {
    "title": "Print Subarray with Maximum Sum",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/maximum-subarray/"
  },
  {
    "title": "Stock Buy and Sell",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"
  },
  {
    "title": "Rearrange the Array Elements by Sign",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/rearrange-array-elements-by-sign/"
  },
  {
    "title": "Next Permutation",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/next-permutation/"
  },
  {
    "title": "Leaders in an Array",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/"
  },
  {
    "title": "Longest Consecutive Sequence",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/longest-consecutive-sequence/"
  },
  {
    "title": "Set Matrix Zeros",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/set-matrix-zeroes/"
  },
  {
    "title": "Rotate Matrix by 90 degrees",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/rotate-image/"
  },
  {
    "title": "Print the Matrix in Spiral Manner",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/spiral-matrix/"
  },
  {
    "title": "Count Subarrays with Given Sum",
    "topic": "Array",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/subarray-sum-equals-k/"
  },
  {
    "title": "Pascal's Triangle",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/pascals-triangle/"
  },
  {
    "title": "Majority Element (N/3 times)",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/majority-element-ii/"
  },
  {
    "title": "3-Sum Problem",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/3sum/"
  },
  {
    "title": "4-Sum Problem",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/4sum/"
  },
  {
    "title": "Largest Subarray with 0 Sum",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/"
  },
  {
    "title": "Count Number of Subarrays with Given XOR K",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/"
  },
  {
    "title": "Merge Overlapping Subintervals",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/merge-intervals/"
  },
  {
    "title": "Merge Two Sorted Arrays Without Extra Space",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/merge-sorted-array/"
  },
  {
    "title": "Find the Repeating and Missing Number",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/find-the-duplicate-number/"
  },
  {
    "title": "Count Inversions",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/count-of-smaller-numbers-after-self/"
  },
  {
    "title": "Reverse Pairs",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/reverse-pairs/"
  },
  {
    "title": "Maximum Product Subarray",
    "topic": "Array",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/maximum-product-subarray/"
  },
  {
    "title": "Binary Search to find X in Sorted Array",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/binary-search/"
  },
  {
    "title": "Implement Lower Bound",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/"
  },
  {
    "title": "Implement Upper Bound",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/"
  },
  {
    "title": "Search Insert Position",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/search-insert-position/"
  },
  {
    "title": "Floor/Ceil in Sorted Array",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-smallest-letter-greater-than-target/"
  },
  {
    "title": "Find the First or Last Occurrence of a Given Number",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/"
  },
  {
    "title": "Count Occurrences of a Number in Sorted Array",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/count-of-matches-in-tournament/"
  },
  {
    "title": "Search in Rotated Sorted Array I",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/search-in-rotated-sorted-array/"
  },
  {
    "title": "Search in Rotated Sorted Array II",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/"
  },
  {
    "title": "Find Minimum in Rotated Sorted Array",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"
  },
  {
    "title": "Find out how many times the Array has been Rotated",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"
  },
  {
    "title": "Single Element in a Sorted Array",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/single-element-in-a-sorted-array/"
  },
  {
    "title": "Find Peak Element",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-peak-element/"
  },
  {
    "title": "Find Square Root of a Number in Log N",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/sqrtx/"
  },
  {
    "title": "Find the Nth Root of a Number using Binary Search",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/powx-n/"
  },
  {
    "title": "Koko Eating Bananas",
    "topic": "Array",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/koko-eating-bananas/"
  },
  {
    "title": "Minimum Number of Days to Make M Bouquets",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/"
  },
  {
    "title": "Find the Smallest Divisor",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/"
  },
  {
    "title": "Capacity to Ship Packages within D Days",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/"
  },
  {
    "title": "Kth Missing Positive Number",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/kth-missing-positive-number/"
  },
  {
    "title": "Aggressive Cows",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/maximize-the-minimum-powered-city/"
  },
  {
    "title": "Book Allocation Problem",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/minimum-largest-item-in-a-split-array/"
  },
  {
    "title": "Split Array  Largest Sum",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/split-array-largest-sum/"
  },
  {
    "title": "Painter's Partition",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/split-array-largest-sum/"
  },
  {
    "title": "Minimize Max Distance to Gas Station",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/minimize-max-distance-to-gas-station/"
  },
  {
    "title": "Median of Two Sorted Arrays",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/median-of-two-sorted-arrays/"
  },
  {
    "title": "Kth Element of Two Sorted Arrays",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/median-of-two-sorted-arrays/"
  },
  {
    "title": "Find the Row with Maximum Number of 1s",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/row-with-maximum-ones/"
  },
  {
    "title": "Search in a 2D Matrix",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/search-a-2d-matrix/"
  },
  {
    "title": "Search in a 2D Matrix II",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/search-a-2d-matrix-ii/"
  },
  {
    "title": "Find Peak Element (2D Matrix)",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-a-peak-element-ii/"
  },
  {
    "title": "Matrix Median",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/"
  },
  {
    "title": "Remove Outermost Parentheses",
    "topic": "String",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/remove-outermost-parentheses/"
  },
  {
    "title": "Reverse Words in a String",
    "topic": "String",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/reverse-words-in-a-string/"
  },
  {
    "title": "Largest Odd Number in String",
    "topic": "String",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/largest-odd-number-in-string/"
  },
  {
    "title": "Longest Common Prefix",
    "topic": "String",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/longest-common-prefix/"
  },
  {
    "title": "Isomorphic Strings",
    "topic": "String",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/isomorphic-strings/"
  },
  {
    "title": "Check Whether One String is a Rotation of Another",
    "topic": "String",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/rotate-string/"
  },
  {
    "title": "Check if two Strings are Anagram of each other",
    "topic": "String",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/valid-anagram/"
  },
  {
    "title": "Sort Characters by Frequency",
    "topic": "String",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/sort-characters-by-frequency/"
  },
  {
    "title": "Maximum Nesting Depth of Parentheses",
    "topic": "String",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/"
  },
  {
    "title": "Roman Number to Integer and vice versa",
    "topic": "String",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/roman-to-integer/"
  },
  {
    "title": "Implement Atoi",
    "topic": "String",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/string-to-integer-atoi/"
  },
  {
    "title": "Count Number of Substrings",
    "topic": "String",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/"
  },
  {
    "title": "Longest Palindromic Substring",
    "topic": "String",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/longest-palindromic-substring/"
  },
  {
    "title": "Sum of Beauty of All Substrings",
    "topic": "String",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/sum-of-beauty-of-all-substrings/"
  },
  {
    "title": "Minimum Times A has to be repeated to make B a Substring of it",
    "topic": "String",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/repeated-string-match/"
  },
  {
    "title": "Inserting a node in LinkedList",
    "topic": "Linked List",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/design-linked-list/"
  },
  {
    "title": "Deleting a node in LinkedList",
    "topic": "Linked List",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/delete-node-in-a-linked-list/"
  },
  {
    "title": "Introduction to DLL",
    "topic": "Linked List",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/design-linked-list/"
  },
  {
    "title": "Insert a node in DLL",
    "topic": "Linked List",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/design-linked-list/"
  },
  {
    "title": "Delete a node in DLL",
    "topic": "Linked List",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/design-linked-list/"
  },
  {
    "title": "Reverse a DLL",
    "topic": "Linked List",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/reverse-linked-list/"
  },
  {
    "title": "Middle of a LinkedList",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/middle-of-the-linked-list/"
  },
  {
    "title": "Reverse a LinkedList [Iterative]",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/reverse-linked-list/"
  },
  {
    "title": "Reverse a LinkedList [Recursive]",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/reverse-linked-list/"
  },
  {
    "title": "Detect a Loop in LinkedList",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/linked-list-cycle/"
  },
  {
    "title": "Find the Starting Point in LL",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/linked-list-cycle-ii/"
  },
  {
    "title": "Length of Loop in LL",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/linked-list-cycle/"
  },
  {
    "title": "Check if LL is Palindrome or Not",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/palindrome-linked-list/"
  },
  {
    "title": "Segregate Odd and Even nodes in LL",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/odd-even-linked-list/"
  },
  {
    "title": "Remove Nth Node from the Back of LL",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/"
  },
  {
    "title": "Delete the Middle Node of a LL",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/"
  },
  {
    "title": "Sort LL",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/sort-list/"
  },
  {
    "title": "Sort a LL of 0s, 1s, and 2s",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/sort-colors/"
  },
  {
    "title": "Find the Intersection Point of Y LL",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/intersection-of-two-linked-lists/"
  },
  {
    "title": "Add 1 to a Number Represented by LL",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/plus-one-linked-list/"
  },
  {
    "title": "Add Two Numbers",
    "topic": "Linked List",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/add-two-numbers/"
  },
  {
    "title": "Reverse LL in group of given Size K",
    "topic": "Linked List",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/reverse-nodes-in-k-group/"
  },
  {
    "title": "Rotate a LL",
    "topic": "Linked List",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/rotate-list/"
  },
  {
    "title": "Flattening of a LL",
    "topic": "Linked List",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/"
  },
  {
    "title": "Clone a Linked List with Random and Next Pointer",
    "topic": "Linked List",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/copy-list-with-random-pointer/"
  },
  {
    "title": "Recursive Implementation of atoi()",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/string-to-integer-atoi/"
  },
  {
    "title": "Pow(x, n)",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/powx-n/"
  },
  {
    "title": "Count Good Numbers",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/count-good-numbers/"
  },
  {
    "title": "Generate Parentheses",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/generate-parentheses/"
  },
  {
    "title": "Print All Subsequences / Power Set",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/subsets/"
  },
  {
    "title": "Count All Subsequences with Sum K",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-ways-to-write-n-as-the-sum-of-k-primes/"
  },
  {
    "title": "Check if there exists a Subsequence with Sum K",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/partition-equal-subset-sum/"
  },
  {
    "title": "Combination Sum I",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/combination-sum/"
  },
  {
    "title": "Combination Sum II",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/combination-sum-ii/"
  },
  {
    "title": "Subset Sum I",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/subsets/"
  },
  {
    "title": "Subset Sum II",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/subsets-ii/"
  },
  {
    "title": "Combination Sum III",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/combination-sum-iii/"
  },
  {
    "title": "Letter Combinations of a Phone Number",
    "topic": "Recursion",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/"
  },
  {
    "title": "Palindrome Partitioning",
    "topic": "Recursion",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/palindrome-partitioning/"
  },
  {
    "title": "Word Search",
    "topic": "Recursion",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/word-search/"
  },
  {
    "title": "N-Queens",
    "topic": "Recursion",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/n-queens/"
  },
  {
    "title": "Rat in a Maze",
    "topic": "Recursion",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/unique-paths-iii/"
  },
  {
    "title": "Word Break",
    "topic": "Recursion",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/word-break/"
  },
  {
    "title": "M-Coloring Problem",
    "topic": "Recursion",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/flower-planting-with-no-adjacent/"
  },
  {
    "title": "Sudoku Solver",
    "topic": "Recursion",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/sudoku-solver/"
  },
  {
    "title": "Expression Add Operators",
    "topic": "Recursion",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/expression-add-operators/"
  },
  {
    "title": "Permutations [without duplicates]",
    "topic": "Recursion",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/permutations/"
  },
  {
    "title": "Permutations [with duplicates]",
    "topic": "Recursion",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/permutations-ii/"
  },
  {
    "title": "Check if a Number is Power of 2 or Not",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/power-of-two/"
  },
  {
    "title": "Count the number of Set Bits",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-1-bits/"
  },
  {
    "title": "Divide Two Integers without using multiplication and division operator",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/divide-two-integers/"
  },
  {
    "title": "Count the number of bits to be flipped to convert A to B",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/minimum-bit-flips-to-convert-number/"
  },
  {
    "title": "Find the Number that Appears Odd Number of Times",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/single-number/"
  },
  {
    "title": "Power Set",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/subsets/"
  },
  {
    "title": "Find XOR of Numbers from L to R",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-xor-of-numbers-from-l-to-r/"
  },
  {
    "title": "Print Prime Factors of a Number",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/smallest-value-after-replacing-with-sum-of-prime-factors/"
  },
  {
    "title": "Sieve of Eratosthenes",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/count-primes/"
  },
  {
    "title": "Power(n, m) mod p",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/powx-n/"
  },
  {
    "title": "Implement Stack using Array",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/implement-stack-using-queues/"
  },
  {
    "title": "Implement Queue using Array",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/implement-queue-using-stacks/"
  },
  {
    "title": "Implement Stack using Queue",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/implement-stack-using-queues/"
  },
  {
    "title": "Implement Queue using Stack",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/implement-queue-using-stacks/"
  },
  {
    "title": "Check for Balanced Parentheses",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/valid-parentheses/"
  },
  {
    "title": "Implement Min Stack",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/min-stack/"
  },
  {
    "title": "Next Greater Element",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/next-greater-element-i/"
  },
  {
    "title": "Next Greater Element II",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/next-greater-element-ii/"
  },
  {
    "title": "Next Smaller Element",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/next-greater-element-i/"
  },
  {
    "title": "Number of NGEs to the Right",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/next-greater-element-i/"
  },
  {
    "title": "Trapping Rainwater",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/trapping-rain-water/"
  },
  {
    "title": "Sum of Subarray Minimums",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/sum-of-subarray-minimums/"
  },
  {
    "title": "Asteroid Collision",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/asteroid-collision/"
  },
  {
    "title": "Sum of Subarray Ranges",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/sum-of-subarray-ranges/"
  },
  {
    "title": "Remove k Digits",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/remove-k-digits/"
  },
  {
    "title": "Largest Rectangle in Histogram",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/largest-rectangle-in-histogram/"
  },
  {
    "title": "Maximal Rectangles",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/maximal-rectangle/"
  },
  {
    "title": "Sliding Window Maximum",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/sliding-window-maximum/"
  },
  {
    "title": "Stock Span Problem",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/online-stock-span/"
  },
  {
    "title": "The Celebrity Problem",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-the-celebrity/"
  },
  {
    "title": "LRU Cache (Important)",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/lru-cache/"
  },
  {
    "title": "LFU Cache",
    "topic": "Stack",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/lfu-cache/"
  },
  {
    "title": "Longest Substring Without Repeating Characters",
    "topic": "General",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/longest-substring-without-repeating-characters/"
  },
  {
    "title": "Max Consecutive Ones III",
    "topic": "General",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/max-consecutive-ones-iii/"
  },
  {
    "title": "Fruit Into Baskets",
    "topic": "General",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/fruit-into-baskets/"
  },
  {
    "title": "Longest Repeating Character Replacement",
    "topic": "General",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/longest-repeating-character-replacement/"
  },
  {
    "title": "Binary Subarray with Sum",
    "topic": "General",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/binary-subarrays-with-sum/"
  },
  {
    "title": "Count Number of Nice Subarrays",
    "topic": "General",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/count-number-of-nice-subarrays/"
  },
  {
    "title": "Number of Substrings Containing All 3 Characters",
    "topic": "General",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/"
  },
  {
    "title": "Maximum Points You Can Obtain from Cards",
    "topic": "General",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/"
  },
  {
    "title": "Longest Substring with At Most K Distinct Characters",
    "topic": "General",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/"
  },
  {
    "title": "Subarray with K Different Integers",
    "topic": "General",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/subarrays-with-k-different-integers/"
  },
  {
    "title": "Minimum Window Substring",
    "topic": "General",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/minimum-window-substring/"
  },
  {
    "title": "Minimum Window Subsequence",
    "topic": "General",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/minimum-window-subsequence/"
  },
  {
    "title": "Kth Largest Element in an Array [use minHeap]",
    "topic": "Heap",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/kth-largest-element-in-an-array/"
  },
  {
    "title": "Kth Smallest Element [use maxHeap]",
    "topic": "Heap",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/"
  },
  {
    "title": "Sort K sorted Array",
    "topic": "Heap",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/sort-an-array/"
  },
  {
    "title": "Merge M sorted Lists",
    "topic": "Heap",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/merge-k-sorted-lists/"
  },
  {
    "title": "Replace each Array element by its corresponding Rank",
    "topic": "Heap",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/rank-transform-of-an-array/"
  },
  {
    "title": "Task Scheduler",
    "topic": "Heap",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/task-scheduler/"
  },
  {
    "title": "Hands of Straights",
    "topic": "Heap",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/hand-of-straights/"
  },
  {
    "title": "Design Twitter",
    "topic": "Heap",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/design-twitter/"
  },
  {
    "title": "Connect N ropes with Minimum Cost",
    "topic": "Heap",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/minimum-cost-to-connect-sticks/"
  },
  {
    "title": "Kth Largest Element in a Stream",
    "topic": "Heap",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/kth-largest-element-in-a-stream/"
  },
  {
    "title": "Maximum Sum Combination",
    "topic": "Heap",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/"
  },
  {
    "title": "Find Median from a Data Stream",
    "topic": "Heap",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/find-median-from-data-stream/"
  },
  {
    "title": "Assign Cookies",
    "topic": "Greedy",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/assign-cookies/"
  },
  {
    "title": "Fractional Knapsack Problem",
    "topic": "Greedy",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/fractional-knapsack/"
  },
  {
    "title": "Greedy Algorithm to find Minimum number of Coins",
    "topic": "Greedy",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/coin-change/"
  },
  {
    "title": "Lemonade Change",
    "topic": "Greedy",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/lemonade-change/"
  },
  {
    "title": "Valid Parenthesis String",
    "topic": "Greedy",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/valid-parenthesis-string/"
  },
  {
    "title": "N meetings in one room",
    "topic": "Greedy",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/meeting-rooms-ii/"
  },
  {
    "title": "Jump Game",
    "topic": "Greedy",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/jump-game/"
  },
  {
    "title": "Jump Game II",
    "topic": "Greedy",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/jump-game-ii/"
  },
  {
    "title": "Minimum number of platforms required for a railway station",
    "topic": "Greedy",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/meeting-rooms-ii/"
  },
  {
    "title": "Job Sequencing Problem",
    "topic": "Greedy",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/task-scheduler/"
  },
  {
    "title": "Candy",
    "topic": "Greedy",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/candy/"
  },
  {
    "title": "Insert Intervals",
    "topic": "Greedy",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/insert-interval/"
  },
  {
    "title": "Non-overlapping Intervals",
    "topic": "Greedy",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/non-overlapping-intervals/"
  },
  {
    "title": "Preorder Traversal of Binary Tree",
    "topic": "Tree",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-preorder-traversal/"
  },
  {
    "title": "Inorder Traversal of Binary Tree",
    "topic": "Tree",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-inorder-traversal/"
  },
  {
    "title": "Post-order Traversal of Binary Tree",
    "topic": "Tree",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-postorder-traversal/"
  },
  {
    "title": "Level Order Traversal / BFS of Binary Tree",
    "topic": "Tree",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-level-order-traversal/"
  },
  {
    "title": "Iterative Preorder Traversal of Binary Tree",
    "topic": "Tree",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-preorder-traversal/"
  },
  {
    "title": "Iterative Inorder Traversal of Binary Tree",
    "topic": "Tree",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-inorder-traversal/"
  },
  {
    "title": "Post-order Traversal of Binary Tree using 2 Stacks",
    "topic": "Tree",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-postorder-traversal/"
  },
  {
    "title": "Post-order Traversal of Binary Tree using 1 Stack",
    "topic": "Tree",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-postorder-traversal/"
  },
  {
    "title": "Height of a Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/maximum-depth-of-binary-tree/"
  },
  {
    "title": "Check if the Binary Tree is Height-Balanced or Not",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/balanced-binary-tree/"
  },
  {
    "title": "Diameter of Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/diameter-of-binary-tree/"
  },
  {
    "title": "Maximum Path Sum in Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-maximum-path-sum/"
  },
  {
    "title": "Check if Two Trees are Identical or Not",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/same-tree/"
  },
  {
    "title": "Zigzag Traversal of Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/"
  },
  {
    "title": "Boundary Traversal of Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/boundary-of-binary-tree/"
  },
  {
    "title": "Vertical Order Traversal of Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/"
  },
  {
    "title": "Top View of Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/"
  },
  {
    "title": "Bottom View of Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/"
  },
  {
    "title": "Right/Left View of Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-right-side-view/"
  },
  {
    "title": "Symmetric Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/symmetric-tree/"
  },
  {
    "title": "Print Root to Node Path in Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-paths/"
  },
  {
    "title": "LCA in Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/"
  },
  {
    "title": "Maximum Width of Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/maximum-width-of-binary-tree/"
  },
  {
    "title": "All Nodes Distance K in Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/"
  },
  {
    "title": "Minimum Time to Burn the Binary Tree from a Node",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/"
  },
  {
    "title": "Count Total Nodes in a Complete Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/count-complete-tree-nodes/"
  },
  {
    "title": "Construct Binary Tree from inorder and preorder",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"
  },
  {
    "title": "Construct the Binary Tree from Postorder and Inorder Traversal",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/"
  },
  {
    "title": "Serialize and Deserialize Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/"
  },
  {
    "title": "Morris Inorder Traversal of a Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-inorder-traversal/"
  },
  {
    "title": "Morris Preorder Traversal of a Binary Tree",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/binary-tree-preorder-traversal/"
  },
  {
    "title": "Flatten Binary Tree to LinkedList",
    "topic": "Tree",
    "difficulty": "Medium",
    "leetcodeLink": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/"
  },
  {
    "title": "Search in a Binary Search Tree",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/search-in-a-binary-search-tree/"
  },
  {
    "title": "Insert a given Node in Binary Search Tree",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/insert-into-a-binary-search-tree/"
  },
  {
    "title": "Delete a Node in Binary Search Tree",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/delete-node-in-a-bst/"
  },
  {
    "title": "Find Kth Smallest/Largest Element in BST",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/"
  },
  {
    "title": "Check if a Tree is a BST or BT",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/validate-binary-search-tree/"
  },
  {
    "title": "LCA in Binary Search Tree",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/"
  },
  {
    "title": "Construct a BST from a Preorder Traversal",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/"
  },
  {
    "title": "Inorder Successor/Predecessor in BST",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/inorder-successor-in-bst/"
  },
  {
    "title": "BST Iterator",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/binary-search-tree-iterator/"
  },
  {
    "title": "Two Sum in BST | Check if there exists a pair with Sum K",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/"
  },
  {
    "title": "Recover BST | Correct BST with two nodes swapped",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/recover-binary-search-tree/"
  },
  {
    "title": "Largest BST in Binary Tree",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/largest-bst-subtree/"
  },
  {
    "title": "BFS (Breadth First Search)",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/"
  },
  {
    "title": "DFS (Depth First Search)",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-islands/"
  },
  {
    "title": "Number of Provinces (CC in Undirected Graph)",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-provinces/"
  },
  {
    "title": "Connected Components Problem in Matrix",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-islands/"
  },
  {
    "title": "Rotten Oranges",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/rotting-oranges/"
  },
  {
    "title": "Flood Fill",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/flood-fill/"
  },
  {
    "title": "Cycle Detection in undirected Graph (BFS)",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/detect-cycle-in-undirected-graph/"
  },
  {
    "title": "Cycle Detection in undirected Graph (DFS)",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/detect-cycle-in-undirected-graph/"
  },
  {
    "title": "0/1 Matrix | BFS approach",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/01-matrix/"
  },
  {
    "title": "Surrounded Regions | Replace O's with X's",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/surrounded-regions/"
  },
  {
    "title": "Number of Enclaves",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-enclaves/"
  },
  {
    "title": "Word Ladder  I",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/word-ladder/"
  },
  {
    "title": "Word Ladder  II",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/word-ladder-ii/"
  },
  {
    "title": "Number of Distinct Islands",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-distinct-islands/"
  },
  {
    "title": "Bipartite Check using BFS",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/is-graph-bipartite/"
  },
  {
    "title": "Bipartite Check using DFS",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/is-graph-bipartite/"
  },
  {
    "title": "Topological Sort Algorithm | DFS",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/course-schedule/"
  },
  {
    "title": "Kahn's Algorithm | BFS",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/course-schedule-ii/"
  },
  {
    "title": "Cycle Detection in Directed Graph | BFS",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/course-schedule/"
  },
  {
    "title": "Cycle Detection in Directed Graph | DFS",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/course-schedule/"
  },
  {
    "title": "Course Schedule  I",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/course-schedule/"
  },
  {
    "title": "Course Schedule  II",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/course-schedule-ii/"
  },
  {
    "title": "Find Eventual Safe States",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-eventual-safe-states/"
  },
  {
    "title": "Alien Dictionary (Topological Sort)",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/alien-dictionary/"
  },
  {
    "title": "Shortest Path in UG with unit weights",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/"
  },
  {
    "title": "Dijkstra's Algorithm",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/network-delay-time/"
  },
  {
    "title": "Shortest Path in a Binary Maze",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/shortest-path-in-binary-matrix/"
  },
  {
    "title": "Path with Minimum Effort",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/path-with-minimum-effort/"
  },
  {
    "title": "Cheapest Flights Within K Stops",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/cheapest-flights-within-k-stops/"
  },
  {
    "title": "Network Delay Time",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/network-delay-time/"
  },
  {
    "title": "Number of Ways to Arrive at Destination",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/"
  },
  {
    "title": "Bellman Ford Algorithm",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/"
  },
  {
    "title": "Floyd Warshall Algorithm",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/"
  },
  {
    "title": "Find the City with the Smallest Number of Neighbours",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/"
  },
  {
    "title": "Minimum Spanning Tree",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/min-cost-to-connect-all-points/"
  },
  {
    "title": "Prim's Algorithm",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/min-cost-to-connect-all-points/"
  },
  {
    "title": "Kruskal's Algorithm",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/min-cost-to-connect-all-points/"
  },
  {
    "title": "Number of Operations to Make Network Connected",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-operations-to-make-network-connected/"
  },
  {
    "title": "Most Stones Removed with Same Row or Column",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/"
  },
  {
    "title": "Accounts Merge",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/accounts-merge/"
  },
  {
    "title": "Number of Islands II",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-islands-ii/"
  },
  {
    "title": "Making a Large Island",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/making-a-large-island/"
  },
  {
    "title": "Swim in Rising Water",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/swim-in-rising-water/"
  },
  {
    "title": "Bridges in Graph  Tarjan's Algorithm of DFS",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/critical-connections-in-a-network/"
  },
  {
    "title": "Articulation Point  I",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/critical-connections-in-a-network/"
  },
  {
    "title": "Kosaraju's Algorithm for Strongly Connected Components",
    "topic": "Graph",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-strongly-connected-components/"
  },
  {
    "title": "Climbing Stairs",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/climbing-stairs/"
  },
  {
    "title": "Frog Jump (Codestudio)",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/jump-game/"
  },
  {
    "title": "Frog Jump with k distances (Codestudio)",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/jump-game-ii/"
  },
  {
    "title": "Maximum sum of non-adjacent elements (House Robber)",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/house-robber/"
  },
  {
    "title": "House Robber II",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/house-robber-ii/"
  },
  {
    "title": "Grid Unique Paths",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/unique-paths/"
  },
  {
    "title": "Grid Unique Paths II",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/unique-paths-ii/"
  },
  {
    "title": "Minimum Path Sum in Grid",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/minimum-path-sum/"
  },
  {
    "title": "Minimum Path Sum in Triangular Grid",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/triangle/"
  },
  {
    "title": "Minimum/Maximum Falling Path Sum",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/minimum-falling-path-sum/"
  },
  {
    "title": "3D DP | Chocolate Pickup",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/cherry-pickup-ii/"
  },
  {
    "title": "Subset Sum equal to target",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/partition-equal-subset-sum/"
  },
  {
    "title": "Partition Equal Subset Sum",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/partition-equal-subset-sum/"
  },
  {
    "title": "Partition Set Into 2 Subsets With Min Absolute Sum Diff",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/"
  },
  {
    "title": "Count Subsets with Sum K",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/count-of-subsets-with-sum-equal-to-x/"
  },
  {
    "title": "0/1 Knapsack",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/ones-and-zeroes/"
  },
  {
    "title": "Minimum Coins",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/coin-change/"
  },
  {
    "title": "Target Sum",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/target-sum/"
  },
  {
    "title": "Coin Change II",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/coin-change-ii/"
  },
  {
    "title": "Unbounded Knapsack",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/unbounded-knapsack/"
  },
  {
    "title": "Longest Common Subsequence",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/longest-common-subsequence/"
  },
  {
    "title": "Print Longest Common Subsequence",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/longest-common-subsequence/"
  },
  {
    "title": "Longest Common Substring",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/maximum-length-of-repeated-subarray/"
  },
  {
    "title": "Longest Palindromic Subsequence",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/longest-palindromic-subsequence/"
  },
  {
    "title": "Minimum insertions to make string palindrome",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/"
  },
  {
    "title": "Minimum Insertions/Deletions to Convert String A to String B",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/delete-operation-for-two-strings/"
  },
  {
    "title": "Shortest Common Supersequence",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/shortest-common-supersequence/"
  },
  {
    "title": "Distinct Subsequences",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/distinct-subsequences/"
  },
  {
    "title": "Edit Distance",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/edit-distance/"
  },
  {
    "title": "Wildcard Matching",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/wildcard-matching/"
  },
  {
    "title": "Best Time to Buy and Sell Stock",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"
  },
  {
    "title": "Buy and Sell Stock  II",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/"
  },
  {
    "title": "Buy and Sell Stock  III",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/"
  },
  {
    "title": "Buy and Sell Stock  IV",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/"
  },
  {
    "title": "Buy and Sell Stocks With Cooldown",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/"
  },
  {
    "title": "Buy and Sell Stocks With Transaction Fee",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/"
  },
  {
    "title": "Longest Increasing Subsequence",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/longest-increasing-subsequence/"
  },
  {
    "title": "Print Longest Increasing Subsequence",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/longest-increasing-subsequence/"
  },
  {
    "title": "Largest Divisible Subset",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/largest-divisible-subset/"
  },
  {
    "title": "Longest String Chain",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/longest-string-chain/"
  },
  {
    "title": "Longest Bitonic Subsequence",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/longest-increasing-subsequence/"
  },
  {
    "title": "Number of Longest Increasing Subsequences",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-longest-increasing-subsequence/"
  },
  {
    "title": "Matrix Chain Multiplication",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/strange-printer/"
  },
  {
    "title": "Minimum Cost to Cut the Stick",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/"
  },
  {
    "title": "Burst Balloons",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/burst-balloons/"
  },
  {
    "title": "Palindrome Partitioning II",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/palindrome-partitioning-ii/"
  },
  {
    "title": "Partition Array for Maximum Sum",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/partition-array-for-maximum-sum/"
  },
  {
    "title": "Maximum Rectangle Area with all 1's",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/maximal-rectangle/"
  },
  {
    "title": "Count Square Submatrices with All Ones",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/count-square-submatrices-with-all-ones/"
  },
  {
    "title": "Implement Trie I",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/implement-trie-prefix-tree/"
  },
  {
    "title": "Implement Trie  II (with count)",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/implement-trie-prefix-tree/"
  },
  {
    "title": "Implement Trie  II",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/design-add-and-search-words-data-structure/"
  },
  {
    "title": "Longest String with All Prefixes",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/longest-word-in-dictionary/"
  },
  {
    "title": "Number of Distinct Substrings in a String",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/"
  },
  {
    "title": "Maximum XOR of Two Numbers in an Array",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/"
  },
  {
    "title": "Maximum XOR With an Element From Array",
    "topic": "General",
    "difficulty": "Easy",
    "leetcodeLink": "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/"
  },
  {
    "title": "Z Function",
    "topic": "String",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-i/"
  },
  {
    "title": "KMP Algorithm / lps(pi) Function",
    "topic": "String",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/"
  },
  {
    "title": "Minimum Characters needed to be Inserted in the Beginning to Make String Palindrome",
    "topic": "String",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/shortest-palindrome/"
  },
  {
    "title": "Check if a String is a Rotation of Another String",
    "topic": "String",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/rotate-string/"
  },
  {
    "title": "Shortest Palindrome",
    "topic": "String",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/shortest-palindrome/"
  },
  {
    "title": "Count Palindromic Substring",
    "topic": "String",
    "difficulty": "Hard",
    "leetcodeLink": "https://leetcode.com/problems/palindromic-substrings/"
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing questions
    await Question.deleteMany({});
    console.log("Cleared existing questions");

    // Insert seed data
    const inserted = await Question.insertMany(seedQuestions);
    console.log(`Seeded ${inserted.length} questions`);

    await mongoose.disconnect();
    console.log("Done. Disconnected from MongoDB.");
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
}

function fixedDiffuculty () {
  const difficulties = {
    "Easy": 1,
    "Medium": 2,
    "Hard": 3
  };

  seedQuestions = seedQuestions.map(question => {
    question.difficultyLevel =  difficulties[question.difficulty];
    return question;
  })

}
fixedDiffuculty();

seed();


