# Performance and Optimization: THE FOUR PRINCIPLES

## The Four Principles

### 1. Measure Before Changing

No optimization starts without a baseline measured on the current source. A change justified only by reasoning is a hypothesis.

### 2. One Method, Both Sides

Measure before and after with the same inputs, environment, warm-up and run count. Results from different methods are not comparable.

### 3. Behavior Stays the Same

An optimization preserves outputs, contracts and error handling. Existing task checks must pass unchanged.

### 4. Optimize the Measured Bottleneck

Change the path the profile shows is costly. Leave code the measurement doesn't implicate.
