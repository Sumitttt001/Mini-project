import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const problemId = params.id;
    
    // Get problem details from our curated list
    const problem = getProblemById(problemId);
    
    if (!problem) {
      return NextResponse.json(
        { error: 'Problem not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(problem);
  } catch (error: any) {
    console.error('Error fetching problem:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to fetch problem' },
      { status: 500 }
    );
  }
}

// Get problem details by ID with full description and test cases
function getProblemById(id: string) {
  const problems: { [key: string]: any } = {
    '1': {
      id: '1',
      title: 'Two Sum',
      titleSlug: 'two-sum',
      difficulty: 'easy',
      tags: ['Array', 'Hash Table'],
      track: 'DSA',
      description: `<p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return <em>indices of the two numbers such that they add up to target</em>.</p>
<p>You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the <em>same</em> element twice.</p>
<p>You can return the answer in any order.</p>`,
      examples: [
        {
          input: 'nums = [2,7,11,15], target = 9',
          output: '[0,1]',
          explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
        },
        {
          input: 'nums = [3,2,4], target = 6',
          output: '[1,2]'
        },
        {
          input: 'nums = [3,3], target = 6',
          output: '[0,1]'
        }
      ],
      constraints: [
        '2 <= nums.length <= 10^4',
        '-10^9 <= nums[i] <= 10^9',
        '-10^9 <= target <= 10^9',
        'Only one valid answer exists.'
      ],
      starterCode: {
        javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    // Your code here
};`,
        python: `def twoSum(nums, target):
    """
    :type nums: List[int]
    :type target: int
    :rtype: List[int]
    """
    # Your code here
    pass`,
        java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Your code here
        return new int[0];
    }
}`,
        cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Your code here
        return {};
    }
};`
      },
      testCases: [
        {
          input: '{"nums": [2,7,11,15], "target": 9}',
          expectedOutput: '[0,1]',
          isHidden: false
        },
        {
          input: '{"nums": [3,2,4], "target": 6}',
          expectedOutput: '[1,2]',
          isHidden: false
        },
        {
          input: '{"nums": [3,3], "target": 6}',
          expectedOutput: '[0,1]',
          isHidden: false
        },
        {
          input: '{"nums": [1,5,3,7,2], "target": 9}',
          expectedOutput: '[2,3]',
          isHidden: true
        },
        {
          input: '{"nums": [-1,-2,-3,-4,-5], "target": -8}',
          expectedOutput: '[2,4]',
          isHidden: true
        }
      ],
      acceptanceRate: 49.5,
      likes: 42000,
      dislikes: 489,
      companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Facebook'],
      link: 'https://leetcode.com/problems/two-sum'
    },
    '26': {
      id: '26',
      title: 'Remove Duplicates from Sorted Array',
      titleSlug: 'remove-duplicates-from-sorted-array',
      difficulty: 'easy',
      tags: ['Array', 'Two Pointers'],
      track: 'DSA',
      description: `<p>Given an integer array <code>nums</code> sorted in <strong>non-decreasing order</strong>, remove the duplicates <strong>in-place</strong> such that each unique element appears only <strong>once</strong>. The <strong>relative order</strong> of the elements should be kept the <strong>same</strong>. Then return <em>the number of unique elements in</em> <code>nums</code>.</p>
<p>Consider the number of unique elements of <code>nums</code> to be <code>k</code>, to get accepted, you need to do the following things:</p>
<ul>
<li>Change the array <code>nums</code> such that the first <code>k</code> elements of <code>nums</code> contain the unique elements in the order they were present in <code>nums</code> initially.</li>
<li>Return <code>k</code>.</li>
</ul>`,
      examples: [
        {
          input: 'nums = [1,1,2]',
          output: '2, nums = [1,2,_]',
          explanation: 'Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively.'
        },
        {
          input: 'nums = [0,0,1,1,1,2,2,3,3,4]',
          output: '5, nums = [0,1,2,3,4,_,_,_,_,_]',
          explanation: 'Your function should return k = 5, with the first five elements of nums being 0, 1, 2, 3, and 4 respectively.'
        }
      ],
      constraints: [
        '1 <= nums.length <= 3 * 10^4',
        '-100 <= nums[i] <= 100',
        'nums is sorted in non-decreasing order.'
      ],
      starterCode: {
        javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    // Your code here
};`,
        python: `def removeDuplicates(nums):
    """
    :type nums: List[int]
    :rtype: int
    """
    # Your code here
    pass`,
        java: `class Solution {
    public int removeDuplicates(int[] nums) {
        // Your code here
        return 0;
    }
}`,
        cpp: `class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        // Your code here
        return 0;
    }
};`
      },
      testCases: [
        {
          input: '{"nums": [1,1,2]}',
          expectedOutput: '2',
          isHidden: false
        },
        {
          input: '{"nums": [0,0,1,1,1,2,2,3,3,4]}',
          expectedOutput: '5',
          isHidden: false
        }
      ],
      acceptanceRate: 52.3,
      likes: 8500,
      dislikes: 200,
      companies: ['Microsoft', 'Amazon', 'Adobe'],
      link: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array'
    },
    '121': {
      id: '121',
      title: 'Best Time to Buy and Sell Stock',
      titleSlug: 'best-time-to-buy-and-sell-stock',
      difficulty: 'easy',
      tags: ['Array', 'Dynamic Programming'],
      track: 'DSA',
      description: `<p>You are given an array <code>prices</code> where <code>prices[i]</code> is the price of a given stock on the <code>i<sup>th</sup></code> day.</p>
<p>You want to maximize your profit by choosing a <strong>single day</strong> to buy one stock and choosing a <strong>different day in the future</strong> to sell that stock.</p>
<p>Return <em>the maximum profit you can achieve from this transaction</em>. If you cannot achieve any profit, return <code>0</code>.</p>`,
      examples: [
        {
          input: 'prices = [7,1,5,3,6,4]',
          output: '5',
          explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.'
        },
        {
          input: 'prices = [7,6,4,3,1]',
          output: '0',
          explanation: 'In this case, no transactions are done and the max profit = 0.'
        }
      ],
      constraints: [
        '1 <= prices.length <= 10^5',
        '0 <= prices[i] <= 10^4'
      ],
      starterCode: {
        javascript: `/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    // Your code here
};`,
        python: `def maxProfit(prices):
    """
    :type prices: List[int]
    :rtype: int
    """
    # Your code here
    pass`,
        java: `class Solution {
    public int maxProfit(int[] prices) {
        // Your code here
        return 0;
    }
}`,
        cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        // Your code here
        return 0;
    }
};`
      },
      testCases: [
        {
          input: '{"prices": [7,1,5,3,6,4]}',
          expectedOutput: '5',
          isHidden: false
        },
        {
          input: '{"prices": [7,6,4,3,1]}',
          expectedOutput: '0',
          isHidden: false
        }
      ],
      acceptanceRate: 54.2,
      likes: 23000,
      dislikes: 700,
      companies: ['Amazon', 'Microsoft', 'Bloomberg'],
      link: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock'
    },
    '217': {
      id: '217',
      title: 'Contains Duplicate',
      titleSlug: 'contains-duplicate',
      difficulty: 'easy',
      tags: ['Array', 'Hash Table', 'Sorting'],
      track: 'DSA',
      description: `<p>Given an integer array <code>nums</code>, return <code>true</code> if any value appears <strong>at least twice</strong> in the array, and return <code>false</code> if every element is distinct.</p>`,
      examples: [
        {
          input: 'nums = [1,2,3,1]',
          output: 'true'
        },
        {
          input: 'nums = [1,2,3,4]',
          output: 'false'
        },
        {
          input: 'nums = [1,1,1,3,3,4,3,2,4,2]',
          output: 'true'
        }
      ],
      constraints: [
        '1 <= nums.length <= 10^5',
        '-10^9 <= nums[i] <= 10^9'
      ],
      starterCode: {
        javascript: `/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    // Your code here
};`,
        python: `def containsDuplicate(nums):
    """
    :type nums: List[int]
    :rtype: bool
    """
    # Your code here
    pass`,
        java: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        // Your code here
        return false;
    }
}`,
        cpp: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        // Your code here
        return false;
    }
};`
      },
      testCases: [
        {
          input: '{"nums": [1,2,3,1]}',
          expectedOutput: 'true',
          isHidden: false
        },
        {
          input: '{"nums": [1,2,3,4]}',
          expectedOutput: 'false',
          isHidden: false
        },
        {
          input: '{"nums": [1,1,1,3,3,4,3,2,4,2]}',
          expectedOutput: 'true',
          isHidden: false
        }
      ],
      acceptanceRate: 61.8,
      likes: 9500,
      dislikes: 1100,
      companies: ['Apple', 'Amazon', 'Adobe'],
      link: 'https://leetcode.com/problems/contains-duplicate'
    },
    '20': {
      id: '20',
      title: 'Valid Parentheses',
      titleSlug: 'valid-parentheses',
      difficulty: 'easy',
      tags: ['String', 'Stack'],
      track: 'DSA',
      description: `<p>Given a string <code>s</code> containing just the characters <code>'('</code>, <code>')'</code>, <code>'{'</code>, <code>'}'</code>, <code>'['</code> and <code>']'</code>, determine if the input string is valid.</p>
<p>An input string is valid if:</p>
<ol>
<li>Open brackets must be closed by the same type of brackets.</li>
<li>Open brackets must be closed in the correct order.</li>
<li>Every close bracket has a corresponding open bracket of the same type.</li>
</ol>`,
      examples: [
        {
          input: 's = "()"',
          output: 'true'
        },
        {
          input: 's = "()[]{}"',
          output: 'true'
        },
        {
          input: 's = "(]"',
          output: 'false'
        }
      ],
      constraints: [
        '1 <= s.length <= 10^4',
        's consists of parentheses only \'()[]{}\'.'
      ],
      starterCode: {
        javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    // Your code here
};`,
        python: `def isValid(s):
    """
    :type s: str
    :rtype: bool
    """
    # Your code here
    pass`,
        java: `class Solution {
    public boolean isValid(String s) {
        // Your code here
        return false;
    }
}`,
        cpp: `class Solution {
public:
    bool isValid(string s) {
        // Your code here
        return false;
    }
};`
      },
      testCases: [
        {
          input: '{"s": "()"}',
          expectedOutput: 'true',
          isHidden: false
        },
        {
          input: '{"s": "()[]{}"}',
          expectedOutput: 'true',
          isHidden: false
        },
        {
          input: '{"s": "(]"}',
          expectedOutput: 'false',
          isHidden: false
        }
      ],
      acceptanceRate: 40.5,
      likes: 18000,
      dislikes: 1200,
      companies: ['Facebook', 'Google', 'Amazon', 'Microsoft'],
      link: 'https://leetcode.com/problems/valid-parentheses'
    },
    '206': {
      id: '206',
      title: 'Reverse Linked List',
      titleSlug: 'reverse-linked-list',
      difficulty: 'easy',
      tags: ['Linked List', 'Recursion'],
      track: 'DSA',
      description: `<p>Given the <code>head</code> of a singly linked list, reverse the list, and return <em>the reversed list</em>.</p>`,
      examples: [
        {
          input: 'head = [1,2,3,4,5]',
          output: '[5,4,3,2,1]'
        },
        {
          input: 'head = [1,2]',
          output: '[2,1]'
        },
        {
          input: 'head = []',
          output: '[]'
        }
      ],
      constraints: [
        'The number of nodes in the list is the range [0, 5000].',
        '-5000 <= Node.val <= 5000'
      ],
      starterCode: {
        javascript: `/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function(head) {
    // Your code here
};`,
        python: `# Definition for singly-linked list.
# class ListNode(object):
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
def reverseList(head):
    """
    :type head: ListNode
    :rtype: ListNode
    """
    # Your code here
    pass`,
        java: `/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */
class Solution {
    public ListNode reverseList(ListNode head) {
        // Your code here
        return null;
    }
}`,
        cpp: `/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        // Your code here
        return nullptr;
    }
};`
      },
      testCases: [
        {
          input: '{"head": [1,2,3,4,5]}',
          expectedOutput: '[5,4,3,2,1]',
          isHidden: false
        },
        {
          input: '{"head": [1,2]}',
          expectedOutput: '[2,1]',
          isHidden: false
        }
      ],
      acceptanceRate: 72.3,
      likes: 17000,
      dislikes: 300,
      companies: ['Amazon', 'Microsoft', 'Apple', 'Facebook'],
      link: 'https://leetcode.com/problems/reverse-linked-list'
    },
    // Add a generic template for other problems
    'default': {
      id: 'default',
      title: 'Problem Title',
      titleSlug: 'problem-title',
      difficulty: 'medium',
      tags: ['Array'],
      track: 'DSA',
      description: `<p>This problem is from the curated LeetCode list. Click the link below to view the full problem description on LeetCode.</p>`,
      examples: [
        {
          input: 'Example input',
          output: 'Example output',
          explanation: 'Visit LeetCode for full details'
        }
      ],
      constraints: [
        'Visit LeetCode for detailed constraints'
      ],
      starterCode: {
        javascript: `// Write your solution here
function solution() {
    // Your code here
}`,
        python: `# Write your solution here
def solution():
    # Your code here
    pass`,
        java: `class Solution {
    public void solution() {
        // Your code here
    }
}`,
        cpp: `class Solution {
public:
    void solution() {
        // Your code here
    }
};`
      },
      testCases: [
        {
          input: '{}',
          expectedOutput: 'result',
          isHidden: false
        }
      ],
      acceptanceRate: 50.0,
      likes: 1000,
      dislikes: 50,
      companies: [],
      link: ''
    }
  };
  
  // Return specific problem or default template
  return problems[id] || { ...problems['default'], id, link: `https://leetcode.com/problems/problem-${id}` };
}
