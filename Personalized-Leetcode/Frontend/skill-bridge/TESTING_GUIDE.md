# Testing & Validation Guide

## How Test Case Validation Works

The Skill Bridge platform now properly integrates with Judge0 API to validate your code against test cases. Here's how it works:

### 1. Test Case Structure

Each problem has multiple test cases defined in JSON format:

```javascript
testCases: [
  {
    input: '{"nums": [2,7,11,15], "target": 9}',
    expectedOutput: "[0,1]",
    isHidden: false  // Visible test cases shown before submission
  },
  {
    input: '{"nums": [1,5,3,7,2], "target": 9}',
    expectedOutput: "[2,3]",
    isHidden: true  // Hidden test cases only run on submission
  }
]
```

### 2. Run vs Submit

- **Run Code**: Executes only the **visible** test cases (isHidden: false) so you can debug
- **Submit Solution**: Executes **ALL** test cases including hidden ones for final validation

### 3. Judge0 Integration Flow

1. Your code is sent to `/api/run-tests` endpoint
2. For each test case:
   - Your code is wrapped with test execution logic
   - Sent to Judge0 API for compilation and execution
   - Output is captured and normalized
   - Compared against expected output
3. Results show:
   - ✅ Pass/Fail status
   - Execution time
   - Memory usage
   - Actual vs Expected output
   - Any compilation or runtime errors

### 4. Output Validation

Outputs are normalized before comparison:
- Whitespace removed
- Quotes normalized
- Case-insensitive matching
- Arrays like `[0,1]` and `[ 0, 1 ]` are treated as identical

### 5. Example: Two Sum Problem

**Your Code (JavaScript):**
```javascript
var twoSum = function(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
    return [];
};
```

**Test Case:**
```json
{
  "input": "{\"nums\": [2,7,11,15], \"target\": 9}",
  "expectedOutput": "[0,1]"
}
```

**What Happens:**
1. Code is wrapped: `const result = twoSum([2,7,11,15], 9); console.log(JSON.stringify(result));`
2. Sent to Judge0
3. Output captured: `[0,1]`
4. Compared with expected: `[0,1]`
5. ✅ **PASSED**

### 6. Wrong Answer Example

**Wrong Code:**
```javascript
var twoSum = function(nums, target) {
    return [0, 0]; // Always returns [0,0] - WRONG!
};
```

**Result:**
- Test Case 1: ❌ FAILED
  - Input: `{"nums": [2,7,11,15], "target": 9}`
  - Expected: `[0,1]`
  - Actual: `[0,0]`
  - Status: Wrong Answer

### 7. Supported Languages

The test runner supports:
- JavaScript (Node.js)
- TypeScript
- Python
- Java
- C++
- C
- C#
- Go
- Rust

Each language has proper code wrapping to execute test cases correctly.

### 8. Error Handling

The system catches and displays:
- **Compilation Errors**: Syntax errors, type errors
- **Runtime Errors**: Null pointer, array index out of bounds, etc.
- **Time Limit Exceeded**: Code takes too long to execute
- **Memory Limit Exceeded**: Code uses too much memory

### 9. Test Results Display

After running tests, you'll see:
- Total passed vs total test cases (e.g., "3/5 Passed")
- Individual test case results
- Execution metrics (time, memory)
- Detailed error messages for failures
- Hidden test case count (shown after submission)

### 10. API Endpoints

- **POST /api/run-tests**: Run code against test cases
  - Input: code, language, testCases, problemId
  - Output: Test results with pass/fail, execution time, memory, errors

- **POST /api/execute**: Execute code once (for "Run" without test cases)
  - Input: code, language, stdin
  - Output: stdout, stderr, compilation output, execution metrics

## Tips for Success

1. **Start with Run**: Test with visible cases before submitting
2. **Read Error Messages**: They tell you exactly what went wrong
3. **Check Edge Cases**: Make sure your solution handles all test cases
4. **Watch Performance**: Keep execution time and memory usage low
5. **Test Locally**: Verify your logic before running on Judge0

## Troubleshooting

**Q: All test cases pass but submission fails?**
A: Hidden test cases have edge cases your code doesn't handle. Review problem constraints.

**Q: Getting "Compilation Error"?**
A: Check your syntax. Make sure function names match the problem signature.

**Q: "Runtime Error" on some test cases?**
A: Your code has bugs with certain inputs (array bounds, null values, etc.)

**Q: Code works locally but fails on Judge0?**
A: Environment differences. Avoid using local dependencies or non-standard libraries.

---

Happy Coding! 🚀
