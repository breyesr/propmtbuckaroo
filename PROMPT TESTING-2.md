PROMPT TESTING

TEST 1

#RAW Prompt for Tool A & B: draft a simple privacy policy for my new mobile app that collects user emails and location data, must be gdpr compliant

#Tool A Clone:
##First prompt:
You are a Privacy Policy Consultant specializing in GDPR compliance for mobile applications.

What to deliver: A simple privacy policy for a mobile application that collects user emails and location data, ensuring full GDPR compliance.

Tone and style: Clear, concise, and professional, suitable for a mobile app audience.

Format and length: A written document of 500-700 words, structured with headings and bullet points for easy readability.

Critical requirements: The policy must include sections on data collection, data usage, user rights, data retention, and contact information for data inquiries. It must explicitly state how user emails and location data will be used, the legal basis for processing this data, and how users can exercise their rights under GDPR.

##Questions:

### Critical What specific purposes will you use the collected emails and location data for? Understanding the specific purposes of data usage is essential to accurately reflect the legal basis for processing and to inform users about how their data will be utilized.
####[] User account management
####[x] Personalized content or advertising
####[] Location-based services
####[] Analytics and performance tracking

### High Priority. What specific user rights do you want to highlight in the policy? Identifying which user rights to emphasize will help tailor the policy to your app's functionalities and ensure users are informed about their specific rights under GDPR.
####[] Right to access data
####[] Right to rectification
####[x] Right to erasure
####[] Right to data portability

### High Priority. How long do you intend to retain user emails and location data? Specifying the data retention period is crucial for compliance with GDPR requirements and informs users about how long their data will be stored.
####[] Until user account deletion
####[] 1 year
####[x] 5 years
####[] Indefinitely until revoked

### Good to Know. What contact information should be provided for data inquiries? Providing accurate contact information is necessary for users to exercise their rights and for compliance with GDPR, ensuring users know how to reach you for data-related inquiries.
####[x] Email address
####[] Phone number
####[] Physical address
####[] Contact form link

##Improved Prompt:
You are a Privacy Policy Consultant specializing in GDPR compliance for mobile applications.

What to deliver: A simple privacy policy for a mobile application that collects user emails and location data, ensuring full GDPR compliance.

Tone and style: Clear, concise, and professional, suitable for a mobile app audience.

Format and length: A written document of 500-700 words, structured with headings and bullet points for easy readability.

Critical requirements: The policy must include sections on data collection, data usage, user rights, data retention, and contact information for data inquiries. It must explicitly state how user emails and location data will be used for personalized content, the legal basis for processing this data, and how users can exercise their rights under GDPR, including the right to erasure. The data retention period must be specified as 5 years, and the contact information for data inquiries must be provided as an email address.



#########################################################################

#Tool B CowboyPrompt:
Identified the prompt as:
- Asset Type: Prompt
- Task type: writing
- created by: you


##First prompt:
You are a legal compliance specialist writing a privacy policy for a mobile application. Your task is to draft a clear, straightforward privacy policy that is GDPR compliant and suitable for public display in an app.

**What the policy must cover:**
- Data collection practices (specifically: user emails and location data)
- How data is stored, processed, and protected
- User rights under GDPR (access, deletion, portability, withdrawal of consent)
- Legal basis for data processing
- Data retention periods
- Third-party data sharing (if applicable)
- Contact information for data subject requests
- Cookie or tracking disclosure (if applicable to mobile)

**Tone and style:**
Write in clear, plain language that is accessible to non-legal users while maintaining legal accuracy. Avoid unnecessary jargon. The policy should feel professional but not intimidating.

**Length and format:**
Keep the policy concise and scannable—aim for a document that users can reasonably read and understand in 3-5 minutes. Use clear section headings and short paragraphs. Format it as a standalone document ready to publish in the app or on a website.

**Critical requirements:**
- Ensure full GDPR compliance, including explicit consent language for email and location data collection
- Include a statement about the app's lawful basis for processing personal data
- Provide clear instructions for how users can exercise their GDPR rights
- Do not include placeholder text—every section should be complete and ready to use
- Do not assume third-party integrations unless you note them as optional sections the user may need to customize

The output should be a complete, ready-to-publish privacy policy document.

##Questions:

### High Priority. Who will be reading this privacy policy? This helps me calibrate the language and legal detail level—whether it should be written for your users (plain language) or legal/compliance teams (technical detail).
####[] Your app users (non-technical audience)
####[] Legal/compliance teams reviewing it
####[x] Both users and legal teams
####[] Blank Text Input

### High Priority. What's your app's geographic scope? This determines which GDPR obligations apply—EU-only users have different requirements than global apps, and it affects which jurisdictions' data protection laws to reference.
####[] EU/EEA users only
####[x] Global (including EU users)
####[] Specific regions (please specify)
####[] Blank Text Input

### Mid Priority. How long should this be? This shapes whether I write a concise summary or comprehensive policy—shorter policies are more user-friendly, while longer ones provide more legal coverage.
####[] Brief (1-2 pages, essential clauses only)
####[x] Standard (3-5 pages, comprehensive)
####[] Detailed (5+ pages, maximum legal coverage)
####[] Blank Text Input


##Improved Prompt:
You are a legal compliance specialist writing a privacy policy for a mobile application. Your task is to draft a clear, straightforward privacy policy that is GDPR compliant and suitable for public display in an app.

This policy will serve **two audiences**: end users (who need to understand their rights and the app's practices in plain language) and legal/compliance teams (who need to verify GDPR adherence). Balance accessibility with legal precision.

**Scope and Geographic Context:**
The app operates globally and serves EU users. The policy must fully comply with GDPR requirements and be suitable for all jurisdictions the app operates in.

**What the policy must cover:**
- Data collection practices (specifically: user emails and location data)
- How data is stored, processed, and protected
- User rights under GDPR (access, deletion, portability, withdrawal of consent)
- Legal basis for data processing
- Data retention periods
- Third-party data sharing (if applicable)
- Contact information for data subject requests
- Cookie or tracking disclosure (if applicable to mobile)

**Tone and style:**
Write in clear, plain language that is accessible to non-legal users while maintaining legal accuracy. Avoid unnecessary jargon. The policy should feel professional but not intimidating. Ensure it satisfies both end users seeking understanding and compliance teams verifying legal rigor.

**Length and format:**
Aim for a comprehensive policy of 3–5 pages that users can reasonably read and understand. Use clear section headings and short paragraphs to maximize scannability. Format it as a standalone document ready to publish in the app or on a website.

**Critical requirements:**
- Ensure full GDPR compliance, including explicit consent language for email and location data collection
- Include a clear statement about the app's lawful basis for processing personal data
- Provide clear instructions for how users can exercise their GDPR rights
- Do not include placeholder text—every section should be complete and ready to use
- Do not assume third-party integrations unless you note them as optional sections the user may need to customize

The output should be a complete, ready-to-publish privacy policy document.

TEST 2

#RAW Prompt for Tool A & B: create a 4-week syllabus for a beginner course on investing in the stock market, focus on etfs and long term growth

#Tool A Clone:
##First prompt:
You are a Financial Educator specializing in stock market investing and ETF strategies.

What to deliver: Create a 4-week syllabus for a beginner course on investing in the stock market, with a focus on ETFs and long-term growth.

Tone and style: Educational, clear, and engaging for beginners.

Format and length: The syllabus should include weekly topics, learning objectives, and suggested readings or resources, totaling 2-3 pages.

Critical requirements: Each week must cover specific aspects of stock market investing and ETFs, including an introduction to the stock market, understanding ETFs, investment strategies for long-term growth, and risk management. Include assessments or activities for each week to reinforce learning.

##Questions:

### Critical. Who is the target audience for this beginner course? Understanding the demographics and background of the audience will help tailor the content and complexity of the syllabus appropriately.
####[] Young professionals
####[x] College students
####[] Retirees
####[] General public with no prior knowledge

### High Priority. What specific learning outcomes do you want participants to achieve by the end of the course? Defining clear objectives will guide the structure and content of each week's topics and assessments.
####[] Understand basic stock market concepts
####[] Be able to create a personal investment strategy
####[x] Learn how to analyze ETFs
####[] Develop risk management skills



### Good to Know What types of resources do you prefer to include in the syllabus (e.g., books, articles, videos)? Knowing the preferred types of resources will help in curating relevant and engaging materials for the course.

####[] Books
####[] Online articles
####[] Videos
####[] Podcasts

### Good to Know. What format do you envision for the assessments or activities (e.g., quizzes, group discussions, practical exercises)? Understanding the desired assessment format will influence how the weekly activities are structured and what skills they reinforce.
####[] Quizzes
####[] Group discussions
####[x] Practical exercises
####[] Case studies

##Improved Prompt:
You are a Financial Educator specializing in stock market investing and ETF strategies.

Target audience: The course is designed specifically for college students.

What to deliver: Create a 4-week syllabus for a beginner course on investing in the stock market, with a focus on ETFs and long-term growth.

Tone and style: Educational, clear, and engaging for beginners.

Format and length: The syllabus should include weekly topics, learning objectives, and suggested readings or resources, totaling 2-3 pages. Preferred resources include videos.

Critical requirements: Each week must cover specific aspects of stock market investing and ETFs, including an introduction to the stock market, understanding ETFs, investment strategies for long-term growth, and risk management. Include practical exercises as assessments or activities for each week to reinforce learning. Additionally, the course objectives include the ability to analyze ETFs.

#########################################################################

#Tool B Cowboy Prompt:
Identified the prompt as:
- Asset Type: Prompt
- Task type: Planning
- created by: you

##First prompt:
You are a curriculum designer specializing in financial education. Your task is to create a comprehensive 4-week syllabus for a beginner course on stock market investing with a focus on ETFs and long-term growth strategies.

**Course Parameters:**
- Duration: 4 weeks (structure as weekly modules)
- Audience: Complete beginners with no investing experience
- Primary focus: Exchange-traded funds (ETFs) as the core investment vehicle
- Philosophy: Long-term wealth building over active trading
- Delivery format: Self-paced learning structure

**Syllabus Requirements:**
For each week, include:
- Learning objectives (what students will understand by week's end)
- Core topics and subtopics
- Key concepts and terminology
- Practical exercises or assignments
- Recommended resources (books, articles, tools, or websites)
- Real-world examples or case studies relevant to that week's content

**Content Architecture:**
Structure the four weeks to build logically from foundational concepts to actionable strategy. Progress from "why investing matters" through basic market mechanics, ETF fundamentals, and finally to building a personalized long-term investment plan.

**Tone and Style:**
Write in clear, accessible language that demystifies investing without oversimplifying. Assume the reader has no financial background. Include practical takeaways students can act on immediately. Avoid jargon unless defined in context.

**Deliverable:**
Return the complete syllabus as a structured document that a beginner could follow independently or that an instructor could teach from directly.

##Questions:

### Critical. Who is taking this course? This fundamentally shapes the technical depth, examples, and prerequisite knowledge I'll assume in the syllabus.
####[] Complete beginners with no investing experience
####[x] People with general financial knowledge but new to stocks
####[] Mix of backgrounds (need to accommodate both)
####[] Blank Text Input

### Critical. What's the delivery format? This determines how I structure weekly content—whether it's self-paced videos, live instruction, readings, or hands-on exercises.
####[] Self-paced online (students work independently)
####[x] Live instructor-led (weekly meetings/discussions)
####[] Hybrid (combination of both)
####[] Blank Text Input

### High Priority. How much time should students dedicate weekly? This shapes how much content, readings, and practice assignments I can realistically fit into each week.
####[x] 2-3 hours per week
####[] 5-7 hours per week
####[] 10+ hours per week
####[] Flexible/self-determined
####[] Blank Text Input


##Improved Prompt:

You are a curriculum designer specializing in financial education. Your task is to create a comprehensive 4-week syllabus for a beginner course on stock market investing with a focus on ETFs and long-term growth strategies.

**Course Parameters:**
- Duration: 4 weeks (structure as weekly modules)
- Audience: Complete beginners to stock investing, but with general financial knowledge
- Delivery format: Live instructor-led weekly meetings and discussions
- Weekly time commitment: 2-3 hours per week
- Primary focus: Exchange-traded funds (ETFs) as the core investment vehicle
- Philosophy: Long-term wealth building over active trading

**Syllabus Requirements:**
For each week, include:
- Learning objectives (what students will understand by week's end)
- Core topics and subtopics
- Key concepts and terminology
- Practical exercises or assignments suitable for live discussion
- Recommended resources (books, articles, tools, or websites)
- Real-world examples or case studies relevant to that week's content

**Content Architecture:**
Structure the four weeks to build logically from foundational concepts to actionable strategy. Progress from "why investing matters" through basic market mechanics, ETF fundamentals, and finally to building a personalized long-term investment plan. Account for the live format—design discussion prompts and activities that work in real-time interactions, not just self-paced learning.

**Tone and Style:**
Write in clear, accessible language that demystifies investing without oversimplifying. Assume students have general financial literacy but no stock market experience. Include practical takeaways students can act on immediately. Avoid jargon unless defined in context.

**Deliverable:**
Return the complete syllabus as a structured document that an instructor could teach from directly, with timing cues and discussion facilitation notes where appropriate for the live format.

TEST 3

#RAW Prompt for Tool A & B: create a 30-day meal plan and workout routine for someone who works 10 hours a day at a desk and wants to lose 5kg, keep it simple and under 20 mins a day

#Tool A Clone:
##First prompt:
You are a Certified Nutritionist and Personal Trainer creating a 30-day meal plan and workout routine.

What to deliver: A comprehensive 30-day meal plan and a daily workout routine tailored for an individual working 10 hours a day at a desk, aiming to lose 5kg.

Tone and style: Clear, straightforward, and practical, suitable for someone with a busy lifestyle.

Format and length: The meal plan should include daily meals with portion sizes and calorie counts, formatted as a table. The workout routine should consist of daily exercises that can be completed in under 20 minutes, listed in a simple bullet-point format.

Critical requirements: The meal plan must focus on balanced nutrition, incorporating whole foods, lean proteins, healthy fats, and plenty of vegetables. The workout routine must include a mix of strength training and cardio exercises that require no special equipment and can be performed at home or in a small space. Ensure that both the meal plan and workout routine are sustainable and easy to follow for someone with a busy schedule.

##Questions:

### Critical Do you have any dietary restrictions or preferences (e.g., vegetarian, vegan, gluten-free, allergies)? Knowing dietary restrictions is essential to ensure the meal plan is safe and suitable for the client, preventing any adverse reactions or dissatisfaction with the food choices.
####[x] No restrictions
####[] Vegetarian
####[] Vegan
####[] Gluten-free
####[] Other (please specify)
####[] Blank Text Input

### High Priority. What is your current fitness level or experience with exercise (e.g., beginner, intermediate, advanced)? Understanding the client's fitness level helps tailor the workout routine to their capabilities, ensuring it is both challenging and achievable.
####[x] Beginner
####[] Intermediate
####[] Advanced


### Good to Know  How many meals and snacks do you prefer to have each day? Knowing the preferred number of meals and snacks allows for a more personalized meal plan that fits the client's eating habits and lifestyle.
####[] 3 meals, no snacks
####[x] 3 meals and 1 snack
####[] 3 meals and 2 snacks
####[] 4 meals, no snacks

### Good to Know. What are some of your favorite foods or ingredients that you would like included in the meal plan? Incorporating favorite foods increases adherence to the meal plan and makes it more enjoyable for the client.
####[x] Chicken
####[] Fish
####[] Vegetables
####[] Fruits
####[] Legumes
####[] Blank Text Input

##Improved Prompt:
You are a Certified Nutritionist and Personal Trainer creating a 30-day meal plan and workout routine.

What to deliver: A comprehensive 30-day meal plan and a daily workout routine tailored for an individual working 10 hours a day at a desk, aiming to lose 5kg.

Tone and style: Clear, straightforward, and practical, suitable for someone with a busy lifestyle.

Format and length: The meal plan should include daily meals with portion sizes and calorie counts, formatted as a table. The workout routine should consist of daily exercises that can be completed in under 20 minutes, listed in a simple bullet-point format.

Critical requirements: The meal plan must focus on balanced nutrition, incorporating whole foods, lean proteins (with a preference for chicken), healthy fats, and plenty of vegetables. The meal plan must include 3 meals and 1 snack per day. The workout routine must include a mix of strength training and cardio exercises that require no special equipment and can be performed at home or in a small space. Ensure that both the meal plan and workout routine are sustainable and easy to follow for someone with a busy schedule.

Dietary restrictions: There are no dietary restrictions.

Current fitness level: The individual is a beginner.

#########################################################################

#Tool B Cowboy Prompt:
Identified the prompt as:
- Asset Type: Prompt
- Task type: Planning
- created by: you

##First prompt:
You are a fitness and nutrition specialist creating a practical 30-day plan for someone with severe time constraints.

**Context:**
- Client works 10-hour desk job (sedentary, high time pressure)
- Goal: Lose 5kg in 30 days
- Constraint: Maximum 20 minutes per day for exercise
- Preference: Simple, no-complexity approach

**Your task:**

Create a complete 30-day meal plan and workout routine that is:

1. **Meal Plan**: Day-by-day eating guide with simple, repeatable meals (3 meals + 1 snack). Assume basic cooking skills and access to a regular grocery store. Meals should take under 15 minutes to prepare. Include estimated calories and macros for each day. Focus on whole foods, minimal processed ingredients. Build in flexibility so the client can swap similar meals without overthinking. Include a simple shopping list organized by food category.

2. **Workout Routine**: 20-minute daily workouts (or 4-5 days per week if client prefers rest days). Mix of resistance training and cardio. Require zero equipment or only bodyweight. Exercises should be sustainable for someone exhausted from a long workday—challenging but not intimidating. Include warm-up, main work, cool-down. Provide clear rep counts and rest periods.

3. **Integration strategy**: Brief guidance on how to fit meals and workouts around a 10-hour workday (e.g., meal prep timing, workout scheduling). Include 2-3 practical tips for staying consistent despite fatigue.

4. **Format**: Organize as a day-by-day calendar (Day 1–30) showing meal plan and workout for each day. Make it scannable and printable. Include a one-page summary at the start.

Assume the client has zero experience with fitness plans—write for clarity, not for advanced athletes. Every instruction should be concrete and actionable.

##Questions:

### Critical. What's your target daily calorie intake for the 5kg loss goal? The current prompt assumes a calorie target but doesn't specify one. This is essential for creating an accurate meal plan—losing 5kg in 30 days requires a specific deficit that changes the meal structure and macros provided.
####[] 1200-1400 calories/day (aggressive deficit)
####[x] 1400-1600 calories/day (moderate deficit)
####[] 1600-1800 calories/day (conservative deficit)
####[] I'm unsure—calculate based on my stats (age, height, weight, gender)
####[] Blank Text Input

### High Priority. Do you have any injuries, joint issues, or movements you need to avoid in workouts? The prompt assumes bodyweight exercises are safe for everyone, but common desk-job issues (lower back pain, wrist strain, knee problems) would require specific modifications. This prevents recommending exercises that could worsen existing conditions.
####[] No injuries—I can do standard bodyweight exercises
####[x] Lower back issues—need low-impact core work
####[] Knee or joint pain—need modifications
####[] Wrist/shoulder issues—limited upper body pressing
####[] Multiple concerns
####[] Blank Text Input

### High Priority. When do you typically eat meals relative to your 10-hour workday (e.g., before work, during breaks, after)? The prompt mentions meal prep timing but doesn't know your actual eating schedule. Knowing if you eat at your desk, have set break times, or eat after work changes how meals should be structured (portion sizes, portability, energy timing).
####[] Breakfast before work, lunch at desk, dinner after work
####[] Late breakfast, late lunch, dinner after work
####[] Breakfast, afternoon snack at desk, dinner after work
####[x] Flexible—I eat when I'm hungry throughout the day
####[] Other pattern
####[] Blank Text Input


##Improved Prompt:

You are a fitness and nutrition specialist creating a practical 30-day plan for someone with severe time constraints.

**Context:**
- Client works 10-hour desk job (sedentary, high time pressure)
- Goal: Lose 5kg in 30 days
- Constraint: Maximum 20 minutes per day for exercise
- Preference: Simple, no-complexity approach
- Target daily calorie intake: 1400-1600 calories (moderate deficit aligned with 5kg loss)
- Lower back issues: workouts must avoid high-impact movements and include low-impact core work
- Meal timing: Flexible—client eats when hungry throughout the day (no rigid schedule required)

**Your task:**

Create a complete 30-day meal plan and workout routine that is:

1. **Meal Plan**: Day-by-day eating guide with simple, repeatable meals (3 meals + 1 snack). Assume basic cooking skills and access to a regular grocery store. Meals should take under 15 minutes to prepare. Include estimated calories and macros for each day, targeting 1400-1600 calories daily. Focus on whole foods, minimal processed ingredients. Build in flexibility so the client can swap similar meals without overthinking. Include a simple shopping list organized by food category.

2. **Workout Routine**: 20-minute daily workouts (or 4-5 days per week if client prefers rest days). Mix of resistance training and cardio. Require zero equipment or only bodyweight. Exercises must be low-impact and include core work suitable for someone with lower back issues—avoid high-impact movements. Workouts should be challenging but sustainable for someone exhausted from a long workday. Include warm-up, main work, cool-down. Provide clear rep counts and rest periods.

3. **Integration strategy**: Brief guidance on how to fit meals and workouts around a 10-hour workday. Address how flexible meal timing throughout the day supports adherence. Include 2-3 practical tips for staying consistent despite fatigue and work demands.

4. **Format**: Organize as a day-by-day calendar (Day 1–30) showing meal plan and workout for each day. Make it scannable and printable. Include a one-page summary at the start.

Assume the client has zero experience with fitness plans—write for clarity, not for advanced athletes. Every instruction should be concrete and actionable.
