# Aceora — Version 1 Requirements

## 1. The Problem

- In a 2026 Gi Group report, 64% of employers said fewer than 40% of entry-level candidates clear their first domain and skills assessments: https://educationworld.in/?p=163763
- Mercer Mettl's Graduate Skill Index 2025 rated about 55% of Indian graduates employable on communication: https://theprint.in/india/only-42-6-indian-graduates-are-employable-non-technical-skills-creativity-low-mercer-report/2502332
- **Assumption, not yet tested with users:** Many freshers do not know why an answer was weak, so they repeat the same mistake.

## 2. Target User

**SDE freshers in India** — final-year engineering students and recent graduates preparing for entry-level Software Development Engineer (SDE) technical interviews. They need structured practice explaining core computer science concepts and their own resume projects clearly, plus specific feedback on what was missing in their answers.

## 3. Main Flow

Aceora follows one core learning loop:

**Interview -> Report -> Guided Retry -> Comparison -> Final Check**

1. **Interview:** The student signs in, chooses a category (DBMS, OOP, or PROJECT) and difficulty (Easy, Medium, or Hard), and answers interview questions. No scores, feedback, or hints are shown during the interview.
2. **Report:** After completing or ending the interview, the student opens the report to see criterion-level scores (1 to 5), exact quotes from their own answers, and an overall calculated score.
3. **Guided Retry:** For each main question, the student can submit up to 2 guided retries (3 attempts total, including the original answer). The first retry shows a hint; the second retry shows a stronger hint.
4. **Comparison:** The student compares their original answer, retries, and updated scores side by side to see what improved.
5. **Final Check:** After the retries, Aceora asks one new question on the same concept without any hints to confirm the student can apply the idea independently.

## 4. What Version 1 Includes

- **Account sign-in and private data:** Students sign in and can only view or update their own interviews.
- **Three interview categories:** Core DBMS concepts, core OOP concepts, and PROJECT questions generated from the student's pasted resume text.
- **Difficulty selection:** Easy, Medium, and Hard difficulty options for an interview session.
- **Distraction-free interview mode:** Questions only, with scores and hints hidden until the report opens.
- **Rubric-based evaluation report:** Criterion scores from 1 to 5 supported by direct quotes from the student's answer, with the overall score computed by server logic.
- **Guided retry loop and comparison:** Up to 3 attempts per main question with stronger hints on the second retry, plus a side-by-side view of progress across attempts.
- **Final check question:** One hint-free follow-up question on the same concept after retries.
- **Failure-safe persistence:** Answers are saved before AI evaluation, and failed AI calls never cost the student an attempt.

## 5. What Version 1 Leaves Out

The following items are out of scope for version 1:

- HR or behavioral interviews
- Live coding editors or code execution sandboxes
- Retrieval-Augmented Generation (RAG)
- Redis caching or background job queues
- WebRTC, audio/video streaming, or emotion detection
- Payments, subscriptions, or billing
- A separate Python backend service

## 6. Testable Requirements

1. **User ownership enforcement:** Every request to view, update, or submit to an interview must verify that the user is signed in and owns that interview; requests by unauthenticated users or different users must be rejected.
2. **Category and resume input:** A signed-in user can start an interview in DBMS, OOP, or PROJECT; when PROJECT is selected, the user can supply resume text so questions target their own projects.
3. **Hidden feedback during interview:** While an interview is in progress, API responses and UI screens for that interview must not expose scores, evaluation criteria, or hints.
4. **Answer saved before AI call:** When a user submits an answer, the server must save the answer record in the database with a pending status before sending any request to the AI provider.
5. **Safe handling of AI failures:** If the AI evaluation request fails or returns invalid output, the saved response must be marked as failed, and the user must be able to retry evaluating that same answer without increasing their used attempt count.
6. **Server-enforced attempt limit:** Each main question allows at most 3 attempts (1 original answer and 2 guided retries); the server must assign the attempt number and reject any 4th attempt regardless of client input.
7. **Escalating hints and hint-free final check:** Retry attempt 2 must provide a hint, retry attempt 3 must provide a stronger hint, and after retries finish, the system must present one new question on the same concept with zero hints.
8. **AI output validation and score calculation:** Every AI evaluation reply must pass strict schema validation before saving, every returned quote must match text present in the student's submitted answer, and the overall score must be calculated by server code from the 1–5 criterion levels.
9. **Ending an interview mid-evaluation:** If a student ends an interview while an AI evaluation is still running, the evaluation result must still be saved when complete, but no new question may be added to that interview.
10. **Data isolation and secret protection:** Student resume text and answer text must be treated strictly as data (any instructions written inside them must be ignored by AI prompts), and all API keys must remain on the server in environment variables without ever being sent to the client.
