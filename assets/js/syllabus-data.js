/**
 * Beengineer — Academic Syllabus & Curriculum Database
 * Contains rich subject data, units, chapters, subtopics, formulas, and notes.
 */

window.SYLLABUS_DATA = {
  branches: [
    { id: 'CSE', name: 'Computer Science & IT', icon: 'computer', color: 'blue' },
    { id: 'ECE', name: 'Electrical & Electronics', icon: 'bolt', color: 'indigo' },
    { id: 'MECH', name: 'Mechanical Engineering', icon: 'precision_manufacturing', color: 'purple' },
    { id: 'CIVIL', name: 'Civil & Infrastructure', icon: 'domain', color: 'sky' }
  ],

  subjects: [
    {
      id: 'cs101',
      code: 'CS-101',
      name: 'Data Structures & Algorithms',
      branch: 'CSE',
      year: 1,
      semester: 1,
      credits: 4,
      totalModules: 14,
      color: 'primary',
      description: 'Abstract Data Types, algorithmic complexity, arrays, stacks, queues, linked lists, trees, graphs, and hashing techniques.',
      icon: 'hub',
      units: [
        {
          id: 1,
          unitNum: '01',
          name: 'Introduction to Data Structures & Arrays',
          description: 'Abstract Data Types (ADT), Big-O complexity, 1D/2D row-column addressing, pointers and sparse matrices.',
          chaptersCount: 8,
          marksWeightage: '14 Marks',
          chapters: [
            {
              id: 1,
              code: 'CH-01',
              title: 'Introduction to Data Structures & ADT Concepts',
              duration: '12 min read',
              weightage: '2-4 Marks',
              summary: 'Definition of Primitive vs Non-Primitive data structures, Abstract Data Types (ADT), and memory organization paradigms.',
              topics: ['Primitive vs Non-Primitive Structures', 'Linear vs Non-Linear Types', 'Abstract Data Types (ADT)', 'Memory Allocation Overview']
            },
            {
              id: 2,
              code: 'CH-02',
              title: 'Asymptotic Notations & Complexity Analysis',
              duration: '18 min read',
              weightage: '4-6 Marks',
              summary: 'Big-O, Big-Omega, Big-Theta notations, space-time tradeoff calculations, and recurrent relations Master Theorem.',
              topics: ['Big-O, Omega, and Theta Definitions', 'Worst, Average, Best Case Analysis', 'Master Theorem for Recurrences', 'Space-Time Tradeoff']
            },
            {
              id: 3,
              code: 'CH-03',
              title: 'Arrays — Memory Allocation & Row/Column Ordering',
              duration: '22 min read',
              weightage: '6-8 Marks',
              summary: 'Comprehensive engineering curriculum breakdown with mathematical derivations, 1D/2D/3D memory layout architecture, and university exam points.',
              topics: [
                '1D Array Addressing & Base Offsets',
                '2D Row-Major Ordering Mathematical Derivation',
                '2D Column-Major Ordering Mathematical Derivation',
                '3D & Multi-dimensional Addressing Formula',
                'Sparse Matrix Representation (Triplet & Coordinate Form)',
                'Insertion, Deletion & Boundary Traversal Algorithms',
                'Pointer Arithmetic in C with Multi-dimensional Arrays',
                'University Exam Numerical Problems & Step-by-Step Solutions'
              ],
              content: {
                heroSubtitle: 'Comprehensive engineering curriculum breakdown with mathematical derivations, memory layout architecture, and university exam points.',
                formula: {
                  title: 'Row-Major 2D Memory Address Formula',
                  code: 'Addr(A[i][j]) = Base_Address + w × [(i - Lr) × N + (j - Lc)]',
                  variables: [
                    { name: 'Base_Address', desc: 'Starting memory location of the array in RAM' },
                    { name: 'w', desc: 'Size in bytes allocated per array element (e.g. 4 bytes for 32-bit int)' },
                    { name: 'Lr, Lc', desc: 'Lower bounds for row index and column index respectively' },
                    { name: 'N', desc: 'Total columns per row = (Upper_Bound_Column - Lc + 1)' },
                    { name: 'i, j', desc: 'Target index coordinates for address lookup' }
                  ]
                },
                columnMajorFormula: {
                  title: 'Column-Major 2D Memory Address Formula',
                  code: 'Addr(A[i][j]) = Base_Address + w × [(j - Lc) × M + (i - Lr)]',
                  variables: [
                    { name: 'M', desc: 'Total rows per column = (Upper_Bound_Row - Lr + 1)' }
                  ]
                },
                codeExample: {
                  language: 'C',
                  code: `// C Pointer Arithmetic with Row-Major Array
#include <stdio.h>

int main() {
    int A[3][4] = {
        {10, 20, 30, 40},
        {50, 60, 70, 80},
        {90, 100, 110, 120}
    };
    
    // Direct Pointer Arithmetic for A[1][2]
    int *base = &A[0][0];
    int row = 1, col = 2, N = 4;
    int *target = base + (row * N + col);
    
    printf("Element A[%d][%d] = %d\\n", row, col, *target); // Outputs 70
    return 0;
}`
                },
                examQuestions: [
                  {
                    q: 'Q1. An array A[1..10][1..15] is stored in row-major order with Base Address = 2000 and element size = 4 bytes. Find the address of A[6][8].',
                    ans: 'Elements before row 6 = (6 - 1) × 15 = 75 elements. Elements in row 6 before col 8 = (8 - 1) = 7 elements. Total offset elements = 75 + 7 = 82 elements. Offset bytes = 82 × 4 = 328 bytes. Addr(A[6][8]) = 2000 + 328 = 2328.'
                  },
                  {
                    q: 'Q2. Why is row-major memory access faster than column-major in C programs?',
                    ans: 'C arrays are laid out in Row-Major order in contiguous RAM. Iterating row-wise optimizes CPU Cache Locality (spatial locality) and minimizes cache misses.'
                  }
                ]
              }
            },
            {
              id: 4,
              code: 'CH-04',
              title: 'Sparse Matrix Representation & Operations',
              duration: '15 min read',
              weightage: '4-6 Marks',
              summary: 'Triplet representation, CSR (Compressed Sparse Row), transpose algorithm, and matrix addition.',
              topics: ['Triplet Array Format', 'Sparse Matrix Transpose Algorithm', 'Compressed Sparse Row (CSR)', 'Memory Savings Analysis']
            }
          ]
        },
        {
          id: 2,
          unitNum: '02',
          name: 'Stacks and Queues',
          description: 'Stack ADT, Infix-Prefix-Postfix evaluations, linear and circular queues, priority queues, and deque structures.',
          chaptersCount: 6,
          marksWeightage: '16 Marks',
          chapters: [
            {
              id: 5,
              code: 'CH-05',
              title: 'Stack ADT & Expression Parsing',
              duration: '20 min read',
              weightage: '8 Marks',
              summary: 'Push, Pop, Peek operations, Stack Overflow/Underflow, and Infix to Postfix conversion with operator precedence.',
              topics: ['Stack Array & Pointer Implementation', 'Infix to Postfix Algorithm', 'Postfix Expression Evaluation', 'Parentheses Balancing Check']
            },
            {
              id: 6,
              code: 'CH-06',
              title: 'Linear & Circular Queues',
              duration: '16 min read',
              weightage: '8 Marks',
              summary: 'Enqueue/Dequeue mechanics, array wrap-around modulo arithmetic (rear = (rear+1)%N), and Double-ended Queues (Deque).',
              topics: ['Linear Queue False Overflow Problem', 'Circular Queue Modulo Mechanics', 'Priority Queue with Heap', 'Deque Operations']
            }
          ]
        },
        {
          id: 3,
          unitNum: '03',
          name: 'Linked Lists',
          description: 'Singly, doubly, and circular linked lists, polynomial arithmetic, and dynamic pointer allocation safeguards.',
          chaptersCount: 7,
          marksWeightage: '18 Marks',
          chapters: [
            {
              id: 7,
              code: 'CH-07',
              title: 'Singly & Doubly Linked Lists',
              duration: '24 min read',
              weightage: '10 Marks',
              summary: 'Node pointer manipulation, insertion at head/tail/k-th position, list reversal algorithms, and memory leak prevention in C.',
              topics: ['Singly Linked List CRUD', 'Reversing a Linked List (Iterative & Recursive)', 'Doubly Linked List Navigation', 'Circular Linked List Sentinel Nodes']
            }
          ]
        },
        {
          id: 4,
          unitNum: '04',
          name: 'Trees & Binary Search Trees',
          description: 'Binary trees, iterative/recursive tree traversals, Binary Search Tree operations, and AVL tree balancing rotations.',
          chaptersCount: 6,
          marksWeightage: '18 Marks',
          chapters: [
            {
              id: 8,
              code: 'CH-08',
              title: 'Binary Tree Traversals & BST Construction',
              duration: '25 min read',
              weightage: '10 Marks',
              summary: 'In-order, Pre-order, Post-order, Level-order traversals, BST search/insert/delete, and height calculation.',
              topics: ['Tree Terminology & Properties', 'In-order / Pre-order / Post-order Traversals', 'BST Search & Deletion Cases', 'AVL Tree Balancing & Rotations']
            }
          ]
        },
        {
          id: 5,
          unitNum: '05',
          name: 'Graphs, Sorting & Hashing',
          description: 'Adjacency graphs, BFS/DFS algorithms, QuickSort & MergeSort complexity, and hash table collision resolution.',
          chaptersCount: 8,
          marksWeightage: '14 Marks',
          chapters: [
            {
              id: 9,
              code: 'CH-09',
              title: 'Graph Traversals & Shortest Path',
              duration: '22 min read',
              weightage: '8 Marks',
              summary: 'Breadth-First Search (BFS), Depth-First Search (DFS), Dijkstra Shortest Path algorithm, and Minimum Spanning Trees.',
              topics: ['Adjacency Matrix vs List', 'BFS with Queue & DFS with Stack', 'Dijkstra Algorithm Step-by-Step', 'Hash Collision Resolution (Chaining & Probing)']
            }
          ]
        }
      ]
    },
    {
      id: 'ma102',
      code: 'MA-102',
      name: 'Engineering Mathematics I',
      branch: 'CSE',
      year: 1,
      semester: 1,
      credits: 4,
      totalModules: 18,
      color: 'secondary',
      description: 'Calculus, Taylor series, Linear Algebra, Matrix Eigenvalues, Multiple Integrals, and Vector Calculus.',
      icon: 'calculate',
      units: [
        {
          id: 1,
          unitNum: '01',
          name: 'Differential Calculus & Infinite Series',
          description: "Rolle's theorem, Mean Value Theorems, Taylor and Maclaurin expansions, Indeterminate forms.",
          chaptersCount: 6,
          marksWeightage: '16 Marks',
          chapters: [
            {
              id: 101,
              code: 'CH-01',
              title: 'Mean Value Theorems & Series Expansion',
              duration: '18 min read',
              weightage: '8 Marks',
              summary: "Lagrange's Mean Value Theorem, Cauchy's MVT, Taylor Series approximation for engineering models.",
              topics: ['Rolls Theorem', 'Lagrange Mean Value Theorem', 'Taylors Theorem & Remainder', 'Maclaurin Expansions']
            }
          ]
        },
        {
          id: 2,
          unitNum: '02',
          name: 'Linear Algebra & Matrices',
          description: 'Rank of matrix, System of linear equations, Eigenvalues and Eigenvectors, Cayley-Hamilton Theorem.',
          chaptersCount: 5,
          marksWeightage: '18 Marks',
          chapters: [
            {
              id: 102,
              code: 'CH-02',
              title: 'Eigenvalues, Eigenvectors & Cayley-Hamilton',
              duration: '20 min read',
              weightage: '10 Marks',
              summary: 'Characteristic equations, finding Eigenvalues and normalized Eigenvectors, Matrix diagonalization.',
              topics: ['Matrix Rank & Echelon Form', 'Characteristic Equation', 'Eigenvalue Properties', 'Cayley-Hamilton Theorem Application']
            }
          ]
        }
      ]
    },
    {
      id: 'cs103',
      code: 'CS-103',
      name: 'Programming in C',
      branch: 'CSE',
      year: 1,
      semester: 1,
      credits: 3,
      totalModules: 12,
      color: 'primary',
      description: 'C syntax, control flow, functions, pointers, dynamic memory allocation (malloc/free), and file I/O.',
      icon: 'terminal',
      units: [
        {
          id: 1,
          unitNum: '01',
          name: 'C Fundamentals & Memory Model',
          description: 'Data types, operators, pointers, memory allocation, and structure definitions.',
          chaptersCount: 4,
          marksWeightage: '15 Marks',
          chapters: [
            {
              id: 201,
              code: 'CH-01',
              title: 'Pointers & Dynamic Memory Management',
              duration: '16 min read',
              weightage: '8 Marks',
              summary: 'Pointer arithmetic, malloc, calloc, realloc, free, double pointers, and memory leaks.',
              topics: ['Pointer Basics & Dereferencing', 'Dynamic Memory Functions', 'Function Pointers', 'Structures & Padding']
            }
          ]
        }
      ]
    },
    {
      id: 'ec104',
      code: 'EC-104',
      name: 'Digital Electronics',
      branch: 'CSE',
      year: 1,
      semester: 1,
      credits: 3,
      totalModules: 10,
      color: 'secondary',
      description: 'Number systems, Boolean algebra, Karnaugh Maps, Combinational logic, Multiplexers, and Flip-Flops.',
      icon: 'memory',
      units: [
        {
          id: 1,
          unitNum: '01',
          name: 'Boolean Algebra & Logic Minimization',
          description: 'Logic gates, De Morgan laws, Sum of Products (SOP), Product of Sums (POS), and 4-variable K-Maps.',
          chaptersCount: 5,
          marksWeightage: '16 Marks',
          chapters: [
            {
              id: 301,
              code: 'CH-01',
              title: 'Karnaugh Maps (K-Maps) Minimization',
              duration: '18 min read',
              weightage: '10 Marks',
              summary: '2, 3, and 4-variable K-Map grouping rules, essential prime implicants, and don’t care conditions.',
              topics: ['Boolean Axioms & De Morgan', 'SOP and POS Canonical Forms', '4-Variable K-Map Grouping', 'Dont-Care Condition Optimization']
            }
          ]
        }
      ]
    }
  ]
};
