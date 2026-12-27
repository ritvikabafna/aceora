Aceora design guide

Save this file as docs/design.md in the project. Every page must follow it.

Main idea

Aceora looks like an answer sheet marked by an examiner. The student's words are the most important thing on the page. The weak line is highlighted, and the reason is written beside it in red. Everything else stays plain and quiet.

Colours
Name	Hex	Use for
Desk	#E9EEF6	Page background
Sheet	#FFFFFF	Answer sheets, forms
Ink	#16213E	Main text, selected question
Soft ink	#3A4666	Supporting text
Pen blue	#2446C8	Main button and links
Rule	#DCE6F6	Ruled lines, empty part of a bar
Edge	#8E9DBE	Input and button borders
Marker	#FFE066	Weak line and hint box
Examiner red	#B4234A	Examiner notes and error messages
Margin	#EFA0B4	Vertical line beside the notes
Improved	#12806A	Gain in a comparison bar
Improved light	#BDE8DC	Better phrases in a new answer

Use light mode only in version 1.

Fonts
Schibsted Grotesk for everything, from next/font/google
Kalam only for short examiner notes, never for buttons, headings or long text
Body text 17 to 19px. Nothing smaller than 16px
Page heading 44 to 58px, extra bold
Shapes and spacing
Sheets have 3px corners and one soft shadow. Buttons and inputs have 6px corners.
Content is at most 1160px wide. The interview page is at most 880px wide.
Buttons and links people tap are at least 44px high.
One blue main button per screen.
No gradients, emoji, icons as decoration, or cards inside cards.
Screens
Home: tagline, one sentence, "Start practising", "See a sample report", a marked answer sheet and the four steps.
Log in and register: one narrow form. Errors appear under the field and say how to fix them.
Dashboard: start an interview on the left. Past interviews and the weakest topic on the right.
Interview: only the question, answer box, progress, Submit and End interview. No scores, menu or hints.
Report: overall level, what went well, what to work on, then one answer sheet at a time. Choose a question from the list to open it.
Answer again: new answer on the left. Hint, first answer and examiner note on the right.
Compare: "You went from 2.9 to 3.9", both answers, what changed, then the final check. If nothing improved, say so plainly.
On a phone

Columns stack into one. The question and answer come first, then notes and hints. Nothing scrolls sideways.

Every page also needs
Loading: say what is happening, such as "Reading your answer…". Do not show only a spinner.
Empty: tell the user what to do, such as "No interviews yet. Start your first one."
Error: say what went wrong and offer the next step. If an answer is saved, say so.
Accessibility: real buttons and labels, a visible outline when using the keyboard, and never colour alone to show meaning.
Words

Plain and short. Use "Answer again", not "Initiate retry". Buttons say what they do. Never show "AI", "tokens" or status names such as PENDING to describe what the student should do.