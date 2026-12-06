# Question and Answer Best Practices

Standards for answering questions about the project from its source.

## Navigation

| Read when | Sections |
|---|---|
| Finding the answer | [1. Research](#1-research) |
| Writing the answer | [2. Answers](#2-answers) |
| Answering impact or design questions | [3. Impact and rationale](#3-impact-and-rationale) |
| Asking the user for decisions | [4. Questions to the user](#4-questions-to-the-user) |

## 1. Research

- Start from the entry point the question names, then follow calls, data and configuration to where the behavior is decided.
- Check the source that actually runs: the current branch, the loaded configuration and the installed versions.
- Read tests for intended behavior and recorded decisions for intent. Note where code and records disagree.

## 2. Answers

- Lead with the direct answer in plain words, then the detail.
- Reference each claim with a file path and symbol or line range.
- Answer only with facts established by the source, configuration, tests or records. If a point isn't established, say it is unknown and name what would establish it. Never present an assumption as an answer.
- Match the depth to the question. Explain terms the asker may not know.

## 3. Impact and rationale

- For "what would this affect", list the callers, consumers, contracts, data and checks the change reaches, and how each was found.
- For "why is it like this", cite the commit, decision record, comment or issue that explains it. Without one, say the reason isn't recorded and name where it might be found, such as the author or the project's decision records.
- Report any defect or risk found while answering as a finding, without fixing it.

## 4. Questions to the user

- Ask only what the source and recorded defaults can't settle and the next step depends on.
- Make each question answerable in a word: concrete options, not open-ended prompts. Name the consequence of each option in plain words, without jargon the user may not know.
- Recommend one option per question and say why in one line.
- Never ask what the request already answered, and never ask the same question twice.
- An explicit choice, or the reply "defaults" to the offered option, is an answer: record the chosen or recommended options as `Confirmed`.
- Treat "sounds good", "whatever you think" or silence as no answer: apply the stated default and record it as `Assumed`, not `Confirmed`.

## Practical guidance

### Common Rationalizations

| Rationalization | Reality |
|---|---|
| The function name says what it does | Names are leads; read the body |
| It probably works like most projects | Answer from this project's source |
| A quick fix while answering saves time | Questions change no files; report it |
| Saying "unknown" looks unhelpful | A guess presented as fact is worse |

### Red Flags

- Claims with no file, symbol or record behind them.
- Answers drawn from documentation or comments without checking code.
- Project files changed to answer a standalone factual question.
- Gaps filled with plausible assumptions.

## The Four Principles

### 1. Answer From Source

Read the code, configuration and records before answering. Memory, names and comments are leads, not evidence.

### 2. Show Where It Comes From

Point to the file, symbol, line range or record behind each claim, so the user can check it.

### 3. Say What Is Unknown

When the source doesn't settle a point, say so and name what would. Never fill a gap with a plausible guess.

### 4. Answer, Don't Change

Questions change no files. If the answer reveals a defect or a needed change, report it as a finding or a suggestion and leave the decision to the user. The one exception is recording the user's answers to asked choices in PROJECT.md and the task record.
