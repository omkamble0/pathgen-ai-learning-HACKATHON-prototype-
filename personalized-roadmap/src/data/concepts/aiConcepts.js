// src/data/concepts/aiConcepts.js
// Structured concept definitions for Python, Data Systems & Machine Learning

import { VERIFIED_SOURCES } from '../sources.js'
import { extendedAiConcepts } from './aiConceptsExtended.js'

const baseAiConcepts = [
  {
    id: 'py-1',
    subject: 'py',
    title: 'Python Memory Model & Execution Architecture',
    difficulty: 'Beginner',
    prerequisites: [],
    estimatedTimeMinutes: 35,
    objectives: [
      'Understand how CPython manages memory allocation via PyObject and reference counting',
      'Distinguish between mutable and immutable data types in Python',
      'Explain how the Global Interpreter Lock (GIL) impacts CPU-bound multithreading'
    ],
    summary: `In CPython, everything is an object (PyObject) residing on the heap. Variables are not memory storage locations containing data; they are reference pointers bound to objects.

CPython primarily uses Reference Counting for memory reclamation: when an object's reference counter hits 0, its memory is instantly deallocated. To solve circular references (Object A -> Object B -> Object A), Python employs a generational Garbage Collector with 3 generations (Gen 0, 1, 2). CPython also features the Global Interpreter Lock (GIL), a mutex that prevents multiple native threads from executing Python bytecodes simultaneously.`,
    misconceptions: [
      'Misconception: In Python, primitive numbers and strings are passed by value like in C. Fact: All variables in Python are pass-by-object-reference. Reassigning a variable simply rebinds the pointer.',
      'Misconception: Python multithreading automatically speeds up heavy matrix multiplication. Fact: The GIL forces single-thread execution for CPU-bound tasks in standard CPython; multiprocessing or C-extension vectorization (like NumPy) is required.'
    ],
    references: [
      VERIFIED_SOURCES.PYTHON_DATA_MODEL
    ],
    examples: [
      {
        language: 'python',
        code: `import sys

# Reference counting demonstration
a = [1, 2, 3] # Reference count: 1
b = a         # Reference count: 2
print(sys.getrefcount(a)) # Output: 3 (including temporary getrefcount arg)

# Mutable default argument trap
def append_item(val, container=None):
    if container is None:
        container = []
    container.append(val)
    return container`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Mutable Default Fix',
      instruction: 'Fix the dangerous mutable default argument bug using Python idiomatic None initialization.',
      codeTop: `def register_experiment(name, tags=`,
      tokenPlaceholder: `None`,
      codeBottom: `):
    if tags is None:
        tags = []
    tags.append(name)
    return tags`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What happens when two variables `a` and `b` reference the same mutable list `[10, 20]` and you execute `a.append(30)`?',
          options: [
            'Only `a` is modified; `b` retains its original copy',
            'Both `a` and `b` reflect `[10, 20, 30]` because they point to the identical memory address',
            'Python raises a ReferenceMutatedException',
            'A shallow copy is created implicitly'
          ],
          correctIndex: 1,
          explanation: 'In Python variables store references to objects. Both variables point to the same memory block on the heap.'
        },
        {
          text: 'How does CPython solve cyclic references between objects when reference counts never reach zero?',
          options: [
            'It crashes with OutOfMemoryError',
            'It relies on the operating system swap file',
            'It runs a cyclic generational garbage collector',
            'It automatically destroys them on function exit'
          ],
          correctIndex: 2,
          explanation: 'Python supplements reference counting with a cyclic generational garbage collector that inspects container objects across 3 generational tiers.'
        },
        {
          text: 'Why does Python threading NOT achieve multi-core speedup for pure CPU calculation loops?',
          options: [
            'Python threads are green threads (fibers)',
            'The Global Interpreter Lock (GIL) serializes bytecode execution to a single thread at any given instant',
            'Operating systems prioritize C threads over Python',
            'Python CPU registers are 16-bit locked'
          ],
          correctIndex: 1,
          explanation: 'The CPython GIL ensures thread-safety for memory management by restricting bytecode execution to one native thread at a time.'
        }
      ]
    },
    projectIdea: 'Build a memory leak detection script using Python `tracemalloc` that monitors heap allocation deltas across heavy batch loops.'
  },
  {
    id: 'py-2',
    subject: 'py',
    title: 'Numerical Computing & Vectorization with NumPy',
    difficulty: 'Intermediate',
    prerequisites: ['py-1'],
    estimatedTimeMinutes: 40,
    objectives: [
      'Understand contiguous memory layout (C-order vs Fortran-order) in NumPy ndarrays',
      'Eliminate Python for-loop bottlenecks using vectorized SIMD broadcasting',
      'Calculate dot products, matrix decompositions, and high-dimensional slicing'
    ],
    summary: `While standard Python lists store arrays of pointers to dispersed heap objects (leading to cache misses), NumPy ndarrays store contiguous, homogeneous blocks of raw memory (like C arrays).

Vectorization is the practice of replacing explicit Python loops with compiled, highly optimized low-level operations (BLAS/LAPACK) leveraging CPU SIMD (Single Instruction, Multiple Data) instructions. Broadcasting allows arithmetic operations between arrays of different shapes without making superfluous memory copies, provided trailing dimensions are compatible (either equal or one of them is 1).`,
    misconceptions: [
      'Misconception: Vectorized operations use less mathematical operations. Fact: They use the same or similar operations, but execute at native C speeds in CPU cache without Python bytecode interpreter overhead.',
      'Misconception: Slicing a NumPy array creates a duplicate array in RAM. Fact: Standard slicing creates a memory VIEW; modifying the slice mutates the original array.'
    ],
    references: [
      VERIFIED_SOURCES.NUMPY_USER_GUIDE
    ],
    examples: [
      {
        language: 'python',
        code: `import numpy as np

# Vectorized Euclidean Distance calculation
# Avoids Python for-loops entirely
def euclidean_distance(matrix_a, matrix_b):
    # Broadcasting: (N, 1, D) - (1, M, D) -> (N, M, D)
    diff = matrix_a[:, np.newaxis, :] - matrix_b[np.newaxis, :, :]
    return np.sqrt(np.sum(diff ** 2, axis=-1))`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Vectorized Matrix Standardization',
      instruction: 'Normalize a feature matrix across columns using vectorized mean and standard deviation.',
      codeTop: `import numpy as np
def standardize_matrix(X):
    mean = np.mean(X, axis=0)
    std = np.std(X, axis=0)
    return `,
      tokenPlaceholder: `(X - mean) / (std + 1e-8)`,
      codeBottom: `
# Verified shape and precision preservation`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Why is a vectorized NumPy calculation 50x–100x faster than an equivalent Python `for` loop?',
          options: [
            'NumPy compiles to WebAssembly dynamically',
            'NumPy uses contiguous C memory buffers and leverages CPU cache locality and SIMD vector registers',
            'NumPy disables CPU context switching',
            'Python lists are stored on disk'
          ],
          correctIndex: 1,
          explanation: 'NumPy avoids pointer chasing and Python bytecode evaluation overhead by utilizing contiguous typed memory and vectorized hardware instructions.'
        },
        {
          text: 'What will happen if you modify elements in a standard NumPy slice `sub = arr[0:5]`?',
          options: [
            'An error is raised because slices are immutable',
            'The original array `arr` is also modified because slicing produces a view, not a copy',
            'Only `sub` changes; `arr` is safely untouched',
            'A temporary memory buffer is created'
          ],
          correctIndex: 1,
          explanation: 'NumPy slices are memory views pointing to the original buffer. Use `.copy()` if you need an isolated clone.'
        },
        {
          text: 'Under NumPy broadcasting rules, can an array of shape `(5, 1)` broadcast with shape `(5, 3)`?',
          options: [
            'No, shapes must be identical',
            'Yes, because the trailing dimension of size 1 stretches to match 3',
            'Only if explicitly transposed',
            'Only with float32 types'
          ],
          correctIndex: 1,
          explanation: 'Dimensions are compatible when they are equal or when one of them is 1. The dimension of size 1 is broadcast across the larger dimension.'
        }
      ]
    },
    projectIdea: 'Implement a vectorized K-Nearest Neighbors classifier from scratch without scikit-learn, benchmarking execution time against loop-based implementations.'
  },
  {
    id: 'py-3',
    subject: 'py',
    title: 'Supervised Learning: Cost Functions, Loss Landscapes & Gradient Descent',
    difficulty: 'Intermediate',
    prerequisites: ['py-2'],
    estimatedTimeMinutes: 45,
    objectives: [
      'Derive Mean Squared Error (MSE) and Cross-Entropy loss functions mathematically',
      'Implement Batch, Mini-Batch, and Stochastic Gradient Descent (SGD) with momentum',
      'Mitigate overfitting using L1 (Lasso) and L2 (Ridge) weight decay regularization'
    ],
    summary: `Supervised machine learning trains parameterized models $f_\\theta(x)$ by minimizing an empirical cost function $J(\\theta)$ over labeled training datasets.

Gradient Descent calculates the partial derivatives of the loss with respect to parameters (the gradient $\\nabla_\\theta J(\\theta)$) and updates weights in the negative gradient direction: $\\theta := \\theta - \\alpha \\nabla_\\theta J(\\theta)$, where $\\alpha$ is the learning rate. Learning rate scheduling, momentum, and adaptive optimizers (like Adam) prevent optimization from stalling in saddle points or oscillating across steep loss valleys.`,
    misconceptions: [
      'Misconception: A training loss of zero means the model is perfect. Fact: Zero training loss is a classic symptom of severe overfitting, leading to catastrophic failure on unseen test data.',
      'Misconception: Gradient descent always finds the global minimum. Fact: In non-convex optimization (such as deep neural networks), gradient descent converges to local minima or saddle points.'
    ],
    references: [
      VERIFIED_SOURCES.SCIKIT_LEARN_REGRESSION
    ],
    examples: [
      {
        language: 'python',
        code: `import numpy as np

# Gradient Descent for Linear Regression from scratch
def gradient_descent(X, y, lr=0.01, epochs=1000):
    m, n = X.shape
    weights = np.zeros(n)
    bias = 0
    
    for _ in range(epochs):
        y_pred = np.dot(X, weights) + bias
        dw = (1 / m) * np.dot(X.T, (y_pred - y))
        db = (1 / m) * np.sum(y_pred - y)
        
        weights -= lr * dw
        bias -= lr * db
        
    return weights, bias`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Weight Update Formula',
      instruction: 'Complete the weight update step using learning rate and partial derivative dw.',
      codeTop: `# Gradient descent update step
weights = weights - `,
      tokenPlaceholder: `lr * dw`,
      codeBottom: `
# Parameters updated in opposite direction of gradient`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What happens if the learning rate $\\alpha$ in gradient descent is set too large?',
          options: [
            'The parameters diverge, overshooting the minimum and causing the loss to explode',
            'Training finishes in 1 epoch safely',
            'The model automatically regularizes with L2 penalty',
            'Gradient calculation runs on GPU'
          ],
          correctIndex: 0,
          explanation: 'An excessively large learning rate causes updates to overshoot the minimum, leading to oscillation and numerical divergence.'
        },
        {
          text: 'Which loss function is mathematically appropriate for binary classification problems?',
          options: ['Binary Cross-Entropy (Log Loss)', 'Mean Absolute Error (MAE)', 'Huber Loss', 'R-Squared Score'],
          correctIndex: 0,
          explanation: 'Binary Cross-Entropy penalizes confident wrong predictions asymptotically toward infinity and is derived from maximum likelihood estimation.'
        },
        {
          text: 'What is the key geometric effect of L1 (Lasso) regularization compared to L2 (Ridge)?',
          options: [
            'L1 drives less important feature weights strictly to zero, providing sparse feature selection',
            'L1 doubles training speed',
            'L1 prevents all matrix multiplications',
            'L2 can only be used with decision trees'
          ],
          correctIndex: 0,
          explanation: 'Because the L1 diamond constraint has sharp vertices on the coordinate axes, optimization contours intersect at zero, creating sparse models.'
        }
      ]
    },
    projectIdea: 'Implement logistic regression with mini-batch SGD and early stopping from scratch, visualizing the decision boundary on 2D datasets.'
  },
  {
    id: 'py-4',
    subject: 'py',
    title: 'Deep Learning Core: Tensors, Autograd & PyTorch Architectures',
    difficulty: 'Advanced',
    prerequisites: ['py-3'],
    estimatedTimeMinutes: 50,
    objectives: [
      'Deconstruct Reverse-Mode Automatic Differentiation (Autograd) and computational graphs',
      'Implement multi-layer perceptrons with non-linear activations (ReLU, GELU, Softmax)',
      'Manage CUDA GPU memory transfers (`.to(device)`) and zeroing gradients (`optimizer.zero_grad()`)'
    ],
    summary: `Deep Learning models functions through layers of parameterized non-linear transformations. PyTorch powers this via two pillars:
1. Tensor computing with hardware acceleration (NVIDIA CUDA, Apple MPS).
2. Dynamic Computational Graphs (Autograd) that trace tensor operations at runtime.

During forward pass, PyTorch builds a Directed Acyclic Graph (DAG) of tensor operations. Calling \'loss.backward()\' triggers reverse-mode automatic differentiation applying the multivariable Calculus Chain Rule from output to input, storing gradients in \'param.grad\'. Before each iteration, \'optimizer.zero_grad()\' is essential because PyTorch accumulates gradients by default.`,
    misconceptions: [
      'Misconception: Forgetting optimizer.zero_grad() causes an error. Fact: PyTorch silently accumulates (sums) gradients into `.grad`, corrupting weight updates without throwing an exception.',
      'Misconception: Linear activation functions can build deep representations. Fact: Multiple stacked linear layers mathematically collapse into a single linear matrix transformation ($W_2(W_1 x) = W_{combined} x$); non-linear activations are required.'
    ],
    references: [
      VERIFIED_SOURCES.PYTORCH_TENSORS
    ],
    examples: [
      {
        language: 'python',
        code: `import torch
import torch.nn as nn
import torch.optim as optim

class NeuralClassifier(nn.Module):
    def __init__(self, in_features, hidden_dim, num_classes):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(in_features, hidden_dim),
            nn.ReLU(),
            nn.Dropout(p=0.2),
            nn.Linear(hidden_dim, num_classes)
        )
        
    def forward(self, x):
        return self.net(x)

device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
model = NeuralClassifier(128, 64, 10).to(device)`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'PyTorch Training Loop Hygiene',
      instruction: 'Zero out previous gradients before computing the backward pass in the PyTorch training step.',
      codeTop: `for inputs, targets in dataloader:
    `,
      tokenPlaceholder: `optimizer.zero_grad()`,
      codeBottom: `
    outputs = model(inputs)
    loss = criterion(outputs, targets)
    loss.backward()
    optimizer.step()`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Why does PyTorch require calling `optimizer.zero_grad()` before `loss.backward()` in a standard training step?',
          options: [
            'Because PyTorch accumulates (adds) gradients into tensor `.grad` attributes by default',
            'To free CUDA memory from previous batches',
            'To reset the learning rate schedule',
            'To randomize layer weights'
          ],
          correctIndex: 0,
          explanation: 'Gradients accumulate by default in PyTorch (useful for gradient accumulation across mini-batches), so they must be explicitly zeroed each step.'
        },
        {
          text: 'What mathematical problem does the ReLU (Rectified Linear Unit) activation function solve compared to Sigmoid?',
          options: [
            'Mitigates the Vanishing Gradient problem for positive inputs ($f\'(x) = 1$ for $x > 0$)',
            'Ensures outputs are bounded between 0 and 1',
            'Guarantees output variance is zero',
            'Allows matrix inversion'
          ],
          correctIndex: 0,
          explanation: 'Sigmoid saturates at both tails with gradients approaching zero. ReLU maintains a constant gradient of 1 for positive inputs, enabling deep architectures.'
        },
        {
          text: 'What context manager should wrap PyTorch evaluation code to prevent tracking operations and save memory?',
          options: ['torch.no_grad()', 'torch.eval_mode()', 'torch.freeze_graph()', 'torch.compile()'],
          correctIndex: 0,
          explanation: '`with torch.no_grad():` disables the Autograd computational graph construction, drastically cutting VRAM usage and accelerating inference.'
        }
      ]
    },
    projectIdea: 'Train and fine-tune a convolutional neural network on CIFAR-10 with data augmentation, learning rate warmups, and mixed-precision (FP16) training.'
  },
  {
    id: 'py-5',
    subject: 'py',
    title: 'Transformers, Self-Attention & Large Language Models (LLMs)',
    difficulty: 'Advanced',
    prerequisites: ['py-4'],
    estimatedTimeMinutes: 55,
    objectives: [
      'Deconstruct the Scaled Dot-Product Attention formula: $\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$',
      'Understand Positional Encodings (RoPE / ALiBi) and Multi-Head Attention projections',
      'Analyze causal masking in autoregressive decoder-only language models'
    ],
    summary: `The Transformer architecture (Vaswani et al.) replaced recurrent networks (RNNs/LSTMs) by removing recurrence in favor of parallelized Self-Attention mechanisms.

In self-attention, input tokens are projected into three vector spaces: Queries ($Q$), Keys ($K$), and Values ($V$). The dot product $QK^T$ computes pairwise token affinity scores, scaled by $\\frac{1}{\\sqrt{d_k}}$ to prevent gradient vanishing in the softmax exponent. Multi-Head Attention projects tokens into multiple parallel subspaces, allowing models to simultaneously attend to syntactic, semantic, and positional contexts.`,
    misconceptions: [
      'Misconception: Transformers process tokens sequentially like a loop. Fact: During training, self-attention processes the entire token sequence simultaneously in parallel tensor matrix multiplications.',
      'Misconception: Self-attention scales linearly with context length. Fact: Standard full self-attention scales quadratically ($O(N^2)$) in compute and memory with sequence length $N$.'
    ],
    references: [
      VERIFIED_SOURCES.HUGGINGFACE_TRANSFORMERS
    ],
    examples: [
      {
        language: 'python',
        code: `import torch
import torch.nn.functional as F

# Pure PyTorch Scaled Dot-Product Attention implementation
def scaled_dot_product_attention(Q, K, V, mask=None):
    d_k = Q.size(-1)
    # Compute scores: (B, H, S, S)
    scores = torch.matmul(Q, K.transpose(-2, -1)) / (d_k ** 0.5)
    
    if mask is not None:
        scores = scores.masked_fill(mask == 0, -1e9)
        
    attn_weights = F.softmax(scores, dim=-1)
    # Weighted sum of values: (B, H, S, D)
    return torch.matmul(attn_weights, V), attn_weights`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Attention Scaling Factor',
      instruction: 'Scale the query-key dot product matrix by the square root of key dimension d_k.',
      codeTop: `# Scaled Dot Product
scores = torch.matmul(Q, K.transpose(-2, -1)) / `,
      tokenPlaceholder: `(d_k ** 0.5)`,
      codeBottom: `
attn_weights = F.softmax(scores, dim=-1)`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'Why does the Transformer divide the dot-product $QK^T$ by $\\sqrt{d_k}$ before applying softmax?',
          options: [
            'For large dimensions $d_k$, dot products grow large in magnitude, pushing softmax into regions with vanishing gradients',
            'To normalize the output vectors to unit length',
            'To convert float32 to int8',
            'To enforce causal masking'
          ],
          correctIndex: 0,
          explanation: 'When vector dimension $d_k$ is large, dot products have large variance. Dividing by $\\sqrt{d_k}$ stabilizes variance to 1, keeping softmax gradients healthy.'
        },
        {
          text: 'What computational complexity does standard full self-attention have with respect to sequence length $N$?',
          options: ['$O(N^2)$ quadratic', '$O(N)$ linear', '$O(\\log N)$ logarithmic', '$O(N^3)$ cubic'],
          correctIndex: 0,
          explanation: 'Every token attends to every other token, forming an $N \\times N$ matrix computation that scales quadratically.'
        },
        {
          text: 'Why do Transformers require Positional Encodings?',
          options: [
            'Because self-attention operations are permutation-invariant and have no intrinsic awareness of token order',
            'To translate text into binary tokens',
            'To encrypt embeddings in memory',
            'To limit vocabulary size'
          ],
          correctIndex: 0,
          explanation: 'Attention treats tokens as an unordered bag of vectors. Positional encodings inject sequence order information into input embeddings.'
        }
      ]
    },
    projectIdea: 'Build a Decoder-Only Generative Mini-Transformer from scratch in PyTorch capable of autoregressively completing code snippets.'
  },
  {
    id: 'py-6',
    subject: 'py',
    title: 'Retrieval-Augmented Generation (RAG) & Vector Databases',
    difficulty: 'Advanced',
    prerequisites: ['py-5'],
    estimatedTimeMinutes: 50,
    objectives: [
      'Architect an end-to-end RAG pipeline: Ingestion, Chunking, Embedding, Vector Search, and Generation',
      'Compare Approximate Nearest Neighbor (ANN) index algorithms: HNSW vs IVF-Flat',
      'Implement Reciprocal Rank Fusion (RRF) combining dense vector embeddings with BM25 sparse keyword search'
    ],
    summary: `Large Language Models suffer from hallucinations and static knowledge cutoff dates. Retrieval-Augmented Generation (RAG) resolves this by grounding LLM responses in external, real-time knowledge bases.

An enterprise RAG pipeline executes:
1. Document Parsing & Semantic Chunking (preserving context boundaries).
2. Dense Embedding Generation via bi-encoder models.
3. Indexing in a Vector Database using Hierarchical Navigable Small World (HNSW) graphs.
4. Hybrid Search combining dense semantic embeddings (cosine similarity) with sparse lexical search (BM25).
5. Context injection into LLM prompts with citation tracing.`,
    misconceptions: [
      'Misconception: Larger chunk sizes are always better for LLM context. Fact: Excessively large chunks dilute semantic density and introduce irrelevant noise; 400-800 token chunks with 10% overlap is standard.',
      'Misconception: Vector search is exact like SQL equality. Fact: At scale, vector databases use Approximate Nearest Neighbor (ANN) heuristics (like HNSW) trading slight precision for millisecond latency.'
    ],
    references: [
      VERIFIED_SOURCES.FASTAPI_DOCS,
      VERIFIED_SOURCES.HUGGINGFACE_TRANSFORMERS
    ],
    examples: [
      {
        language: 'python',
        code: `import numpy as np

# Cosine Similarity for Dense Vector Search
def cosine_similarity(query_vec, doc_matrix):
    query_norm = query_vec / np.linalg.norm(query_vec)
    doc_norms = doc_matrix / np.linalg.norm(doc_matrix, axis=1, keepdims=True)
    # Cosine score is dot product of normalized vectors
    return np.dot(doc_norms, query_norm)`
      }
    ],
    interactiveActivity: {
      type: 'token_completion',
      title: 'Cosine Similarity Normalization',
      instruction: 'Normalize the query vector to unit length by dividing by its Euclidean L2 norm.',
      codeTop: `def normalize_vector(v):
    norm = np.linalg.norm(v)
    if norm == 0:
        return v
    return `,
      tokenPlaceholder: `v / norm`,
      codeBottom: `
# Resulting vector has unit length 1.0`
    },
    quiz: {
      passingScore: 3,
      questions: [
        {
          text: 'What is the primary advantage of HNSW (Hierarchical Navigable Small World) index in vector databases?',
          options: [
            'Provides $O(\\log N)$ Approximate Nearest Neighbor search time on high-dimensional vectors with high recall',
            'Reduces vector dimensions to 1D',
            'Eliminates the need for embedding models',
            'Compresses text into zip files'
          ],
          correctIndex: 0,
          explanation: 'HNSW organizes high-dimensional vectors into multi-layer graph skip-lists, providing sub-linear $O(\\log N)$ search latency.'
        },
        {
          text: 'What does Hybrid Search combine in modern RAG systems?',
          options: [
            'Dense vector semantic search (embeddings) with sparse lexical keyword search (BM25/TF-IDF)',
            'Relational SQL joins with CSV files',
            'Image generation with audio models',
            'CPU with GPU memory'
          ],
          correctIndex: 0,
          explanation: 'Hybrid search balances semantic matching (handling synonyms) with exact keyword matching (handling precise acronyms, IDs, and names).'
        },
        {
          text: 'Why is semantic chunking with overlap critical when processing documents for RAG?',
          options: [
            'To prevent splitting a coherent sentence or thought across chunk boundaries, preserving context',
            'To bypass token limits on the database',
            'To encrypt chunks at rest',
            'To duplicate storage space'
          ],
          correctIndex: 0,
          explanation: 'Chunk overlap ensures that ideas and sentence contexts crossing the split boundary remain intact in at least one retrieved chunk.'
        }
      ]
    },
    projectIdea: 'Build a production-grade RAG QA bot over proprietary technical documentation with hybrid search and streaming responses.'
  }
]

export const aiConcepts = [
  ...baseAiConcepts,
  ...extendedAiConcepts
]

