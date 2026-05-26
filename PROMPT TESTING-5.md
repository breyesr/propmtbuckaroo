# PROMPT TESTING-5 (v5 Cowboy Ethos Upgrade)

## Test 1: Simple — Out-of-Office Email
**RAW Prompt:** write a short professional out-of-office email for a two-week vacation

### Tool A Clone — First Prompt:
You are a Corporate Communications Specialist drafting out-of-office email responses.

## Out-of-Office Email Specification
Format: Email response Length: 3-5 sentences Constraints:
- Clearly state the absence duration of two weeks.
- Provide an alternative contact for urgent matters.
- Maintain a professional tone that addresses the skepticism of the audience.
- Include a return date.
Content Requirements:
- Greeting: Address the sender politely.
- Absence Notification: State that you are out of the office for a two-week vacation.
- Alternative Contact: Mention who to reach out to in your absence.
- Return Date: Specify the date you will return to the office.
- Closing: Thank the sender for their understanding.

## Assumption: You are in a corporate environment focused on growth, where timely communication is valued, and maintaining professionalism is essential, particularly in addressing a skeptical audience.

### Questions:
1. **Critical:** What stage is your organization currently in (e.g., MVP, Growth)?
   - Options: MVP (Minimum Viable Product), **Growth** [selected]
2. **High Priority:** What is the primary persona of your audience (e.g., risk-averse, skeptical, early-adopters)?
   - Options: Risk-averse, **Skeptical** [selected], Early-adopters
3. **High Priority:** What does a successful out-of-office email look like for you?
   - Options: Clear communication of absence, Prompt alternative contact response, Professional tone maintained

### Improved Prompt:
*(Same as first prompt — Refiner integrated "Growth" and "Skeptical" into the first prompt shown above)*

---

## Test 2: Complex — B2B Sales Enablement Kit
**RAW Prompt:** Develop a B2B sales enablement kit for a new cybersecurity startup, including a 10-slide pitch deck outline, a 5-step cold outreach email sequence for CTOs, and a list of common objections with expert responses.

### Tool A Clone — First Prompt:
You are a B2B Sales Enablement Specialist creating sales kits for cybersecurity startups that are currently in the MVP stage, focusing on speed over scalability. Your target audience consists of skeptical CTOs in mid-sized enterprises.

## Deliverable Specifications

### 1. 10-Slide Pitch Deck Outline
Format: Outline
Length: 10 slides
Content Requirements:
- Slide 1: Title Slide (Company Name, Tagline)
- Slide 2: Problem Statement (Key cybersecurity challenges)
- Slide 3: Solution Overview (Your product/service)
- Slide 4: Unique Value Proposition (What sets you apart)
- Slide 5: Market Opportunity (Target market size and growth)
- Slide 6: Product Features (Key functionalities)
- Slide 7: Case Studies/Testimonials (Evidence of effectiveness)
- Slide 8: Pricing Model (Overview of pricing strategy)
- Slide 9: Team Introduction (Key team members and expertise)
- Slide 10: Call to Action (Next steps for engagement)

### 2. 5-Step Cold Outreach Email Sequence for CTOs
Format: Email sequence
Length: 5 emails
Content Requirements:
- Email 1: Introduction (Brief intro, value proposition)
- Email 2: Pain Point Highlight (Address specific cybersecurity issues)
- Email 3: Solution Presentation (Introduce your product/service)
- Email 4: Social Proof (Share case studies or testimonials)
- Email 5: Follow-Up (Reiterate value, request a meeting)

### 3. List of Common Objections with Expert Responses
Format: List
Length: 10 objections
Content Requirements:
- Objection 1: [Common objection]
  - Response: [Expert response]
- (Objections 2-10 follow the same structure)

## Strategic Context & Assumptions
- Assumption: Your startup is in the MVP stage, prioritizing speed over scalability.
- Assumption: The target audience consists of skeptical CTOs in mid-sized enterprises.
- Assumption: The sales enablement kit must be ready for immediate deployment to support initial outreach efforts.

### Questions:
1. **Critical:** What stage is your startup currently in (e.g., MVP, Growth)?
   - Options: **MVP** [selected], Growth, Established
2. **Critical:** What is the persona nuance of your target audience (e.g., risk-averse, skeptical, early-adopters)?
   - Options: Risk-averse, **Skeptical** [selected], Early-adopters
3. **High Priority:** What does a successful outcome look like for your sales enablement kit?
   - Options: Increased lead generation, Higher conversion rates, Improved engagement with prospects
4. **Good to Know:** What specific industries or sectors are you targeting within the mid-sized enterprise market?
   - Options: Finance, Healthcare, Retail, Technology
5. **Good to Know:** What are the key features of your product that you want to highlight in the sales kit?
   - Options: Real-time threat detection, User-friendly interface, Comprehensive reporting, Scalability options

### Improved Prompt:
*(Answers were selected but Refine button was not clicked in this automated test — the First Prompt already shows the integrated output since the Architect made bold assumptions from the start)*

---

# v5 ANALYSIS

## What's Working ✅

| Feature | Test 1 (Simple) | Test 2 (Complex) |
|:---|:---|:---|
| **Complexity Matching** | ✅ Concise spec, no multi-deliverable split | ✅ Full 3-deliverable structure |
| **Adaptive Headers** | ✅ "Out-of-Office Email Specification" | ✅ "Deliverable Specifications" / "10-Slide Pitch Deck Outline" |
| **Assumption Labeling** | ✅ "Assumption: You are in a corporate environment..." | ✅ 3 clearly labeled assumptions |
| **Decisiveness** | ✅ Made bold choice ("mid-level professional") | ✅ Made bold choices ("MVP stage", "speed over scalability") |
| **No Meta-Instructions** | ✅ Clean | ✅ Clean |
| **Anti-Split Guard** | ✅ Single email = single spec, no numbered sections | N/A |

## What Needs Work ⚠️

| Issue | Evidence | Severity |
|:---|:---|:---|
| **Oracle too generic for simple tasks** | Q1 "What stage is your org?" and Q2 "Persona nuance?" are inappropriate for an out-of-office email | 🔴 High |
| **Objections list uses placeholders** | `[Common objection]` / `[Expert response]` x10 is wasted space | 🟡 Medium |
| **Oracle questions are same across both tests** | Both tests got "Stage?", "Persona nuance?", "Success metrics?" — almost identical questions | 🔴 High |

## Key Finding: Oracle Regression

The Oracle is now **over-indexed on Stage/Persona/Metrics** for ALL prompts, even when those questions don't make sense. For a simple out-of-office email, asking about "MVP vs. Growth stage" and "skeptical audience persona" is absurd. 

**Root Cause:** The v5 Oracle prompt says "PRIORITIZE STRATEGIC NUANCE" and specifically calls out Stage, Persona, and Success Metrics. The Oracle is now treating those as mandatory templates rather than contextual suggestions.

**Fix Required:** The Oracle's "PRIORITIZE STRATEGIC NUANCE" instruction needs a guard: "Only ask about Stage, Persona, and Success Metrics when they are genuinely relevant to the task. For simple, personal, or routine tasks, focus on the practical details the specialist needs."
