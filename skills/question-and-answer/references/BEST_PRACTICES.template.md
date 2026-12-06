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
