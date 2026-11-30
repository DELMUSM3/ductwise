# Decisions so far

| Topic | Decision |
| --- | --- |
| Scope for now | Grade 1 Environmental Activities, built fully. Other grades and subjects later. |
| Pilot sub-strands | Plants, Our market, Cleaning my body, Water. |
| Learner identity | Learners are picked from a teacher's class list (not anonymous). This moves class lists into version 1. See notes below. |
| Read-aloud | Recorded audio. Script in `docs/audio-script.md`. |
| Pictures | Simple drawings made by us. Replace any later. |
| Early-reader font | Test one (for example Andika) in the UI and UX pass. |
| Palette and fonts | Concept A. Work Sans and Open Sans. |
| AI route | AI SDK through Vercel AI Gateway (Zip 8). |
| Sign-in | Teachers: email link and Google. |
| Result labels | Exceeds, Meets, Approaches, Below expectations. |

## Notes on class lists
- A teacher creates a class and adds first names only. A learner taps their own name on the drill link.
- Children's names are personal data, so the lawyer check on Kenya's Data Protection Act must happen before any pilot. Ask who must consent (school, parent or teacher) and how long names may be kept.
- New tables: `classes`, `learners` (first name or nickname, class, teacher). Results link to a learner, not to free text.
- The drill link needs a way to pick the class, for example a short class code. This is designed in Zip 5 and 6.
