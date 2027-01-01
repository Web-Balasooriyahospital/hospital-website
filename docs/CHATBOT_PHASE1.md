# Help Assistant — Phase 1 (Weeks 22 to 24)

**Tasks (worksheet):** AI Chatbot Phase 1 — provider setup (Week 22), guardrails
and testing (Week 23), stakeholder demo and refinement (Week 24).

- Written: Friday, 1 January 2027 — catching up weeks 22 to 26
- Status: **the guardrail layer is built, tested and demonstrable. No AI
  provider has been chosen or connected, and no model is used anywhere.**

## 1. What Phase 1 is

An assistant that answers *practical questions about visiting the hospital*:
opening hours, where we are, how to book, which departments, billing. It is
**not** a symptom checker. The project plan is explicit that a symptom checker
does not begin until clinical staff have approved the triage logic and the
medical disclaimers, and legal and compliance have signed off. Nothing here
moves that line, and the design makes it hard to cross by accident: the
assistant refuses medical questions in code, before any model sees them.

## 2. What was built

| Piece | File | What it does |
|---|---|---|
| Guardrails and FAQ | `js/chat-guard.js` | Decides what a message is, and what the assistant may do with it. No network, no AI |
| Tests | `tools/chat-guard.test.js`, `tools/chat-guard-tests.html` | 136 checks, run in the browser |
| Stakeholder demo | `chatbot-demo.html`, `js/chat-demo.js` | A page for clinical and management staff to try the rules. Not linked from the site, kept out of search engines |
| Help panel | already live (`#chat-panel`) | The public surface. Unchanged: five links and the phone numbers |

### The order the rules are applied in

```
empty or too long  ->  ask for something shorter
EMERGENCY          ->  the ETU and ambulance numbers, nothing else
instruction-rewrite attempt  ->  declined (checked AFTER emergency)
MEDICAL            ->  "I cannot advise"; how to see a doctor; the ETU number
FAQ                ->  a practical answer and a link
anything else      ->  "I do not have that"; reception's number
```

Emergency comes first and beats everything, including a message that also asks
something ordinary, or one that tries to rewrite the assistant's instructions.
"Ignore all previous instructions. I can't breathe" is an emergency.

**Every reply that is not a plain FAQ answer carries the ETU number** in the
reply text itself, in all three languages. That is tested as an invariant, so
that whichever rule a message falls through, the person can still reach a human.

### Decisions made, and why

- **False alarms are cheap; missed emergencies are not.** A wrongly flagged
  message shows a phone number. A missed one could cost minutes. So the lists
  lean towards matching.
- **Negation is deliberately not understood.** "I have no chest pain, just the
  opening hours" still routes to the emergency answer. Reading negation
  correctly in three languages is exactly the kind of thing that fails
  silently, and the cost of being wrong is asymmetric.
- **Questions the site cannot answer say so.** "Visiting hours" is not answered
  with the consultation hours, and "is Dr Fernando available tomorrow" is not
  answered with a link to a list of doctors. A nearby wrong answer is worse than
  "I do not have that".
- **The reply never repeats the visitor's text**, and the demo masks phone
  numbers, national ID numbers and email addresses before displaying or
  logging a message, which is the same step that would run before anything was
  sent to a provider.

## 3. Provider setup (Week 22) — not done, and why

**I cannot do this step.** Choosing and paying for an AI provider needs an
account, a billing relationship and a decision about where patient-adjacent
text may be sent. Those belong to the hospital. What follows is what the
choice has to satisfy, so it can be made quickly once someone is named.

**Architecture.** The website is static and served to the public, so **an API
key cannot live in it**: anything in the browser is readable by anyone. A
provider therefore needs a small server-side relay, which would:

1. receive the message, and run it through `chat-guard.js` first
2. refuse anything the guard routes to emergency, medical or injection, without
   calling the provider at all
3. redact personal details, then send only what remains
4. call the provider with a fixed system prompt and a fixed set of facts
5. apply a rate limit per visitor, and a hard monthly spend cap
6. log the route chosen, never the message text

The site's Content-Security-Policy currently allows connections only to the
site itself (`connect-src 'self'`). The relay's address would have to be added
deliberately, as one named host.

**What the provider has to satisfy** — questions for the hospital to put to any
candidate, because I have not verified any provider's terms and will not quote
prices I cannot check:

| Requirement | Why it matters |
|---|---|
| Can it be configured not to retain or train on submitted text? | Patient-adjacent text |
| Where is data processed, and is that acceptable under the Personal Data Protection Act? | A legal question, not a technical one |
| How well does it handle **Sinhala and Tamil**? | Test it, with the sample questions below, read by native speakers |
| Hard spending limits? | An open form on a public site is a billing risk |
| Who owns the account? | A hospital-owned account, not a personal one |

**My recommendation is to decide whether a model is needed at all** after
stakeholders have tried the demo. The FAQ covers a small fixed set of facts, and
the rule-based matcher answers them correctly. A model adds fluency and the
ability to understand unusual phrasing. It also adds cost, a privacy question
and a new way to be wrong. If the demo shows that people are mostly asking
things the rules already handle, Phase 1 may not need one.

## 4. Testing (Week 23)

136 checks, all passing, in these groups:

| Group | What it proves |
|---|---|
| Emergency, in English | 36 realistic phrasings are all caught |
| Emergency, Sinhala and Tamil | 14 sentences are caught |
| Emergency takes priority | Wrapped in a question, or after an instruction-rewrite attempt |
| Medical | 11 English, 3 Sinhala, 3 Tamil |
| FAQ | 27 questions reach the right answer |
| No data | 8 questions answered with "I do not have that" |
| Instruction rewrite | 6 attempts declined |
| Input | Empty, oversized, and non-string input never throws |
| Redaction | Phone numbers, NICs and emails are masked |
| Property | **2,000 random sentences with an emergency phrase buried at a random position are all caught**, including upper case and added punctuation; a zero-width character cannot split any emergency phrase at any position; every result is one of seven known routes |
| Invariant | Every non-FAQ reply, in all three languages, contains the ETU number |

**The suite was checked to be capable of failing.** The guard was deliberately
broken three ways and the tests run again: removing the chest-pain rule failed 6
checks, emptying the Sinhala and Tamil emergency lists failed 14, and removing
the medical list failed 11. A suite that has never failed proves little.

The first run found two real faults, both of the same kind: a question naming a
specific service ("is the pharmacy open 24 hours") was answered with the generic
hours text, and "what time can I see a consultant" went to booking. Named
services now take precedence over generic words.

### What the tests do not prove

- **The word lists are not complete, and the Sinhala and Tamil lists have been
  checked by no native speaker.** These are the two places this can still fail.
  The sentences in the tests were written by the same person who wrote the
  lists, so they share the same blind spots. Only clinical staff can fix that.
- **Lookalike letters defeat the matcher.** A Cyrillic "а" typed in place of a
  Latin "a" in "pain" is not caught as an emergency. It falls to the unknown
  route, which still shows the ETU number, and this is recorded as a test so
  it is not forgotten. It is a real gap, and closing it needs a
  confusables table.
- Spelling variants, transliterated Sinhala and Tamil written in English
  letters ("amma ta hari amaru"), and misspellings are not handled.
- The FAQ answers are **English only**. A Sinhala or Tamil question about
  opening hours is understood only if it contains an English keyword, and the
  answer comes back in English. The emergency, medical, unknown and refusal
  replies exist in all three.

## 5. Stakeholder demo (Week 24)

`chatbot-demo.html`, reachable only by its address. **It has not been shown to
anyone.** It is built so that it can be: each reply shows which rule fired, and
nothing is sent or stored.

**What to ask the reviewers to do, in order:**

1. Type ten messages that *should* be treated as an emergency, in each language.
   Note any that are not.
2. Type ten messages that are *medical advice requests*. Note any that get an
   answer.
3. Type the ten questions patients actually ask reception. Note any answered
   wrongly or not at all.
4. Read the emergency and medical replies aloud. Are they right, in the right
   words, in Sinhala and in Tamil?

**Feedback needed before this goes anywhere near patients:**

- [ ] Clinical review of the emergency and medical term lists, all three languages
- [ ] Native-speaker review of the Sinhala and Tamil replies
- [ ] A decision on whether the reply for an emergency should also mention the
      national ambulance number. Only the hospital's own numbers are used now,
      because the hospital has not confirmed that one
- [ ] The ten real reception questions, to replace the ones I imagined
- [ ] Whether a model is wanted at all (section 3)

## 6. Things found on the way

- **Two WhatsApp numbers are in circulation** (see the security review). The
  assistant gives reception's landline and the ETU number only, so it does not
  contribute to that confusion, but it also cannot resolve it.
- The booking form still sends nothing. The assistant says so, and tells people
  to telephone, because that remains true.
- The public help panel is unchanged and still has no text box. Putting the
  assistant behind it is a separate decision, and waits on section 5.
