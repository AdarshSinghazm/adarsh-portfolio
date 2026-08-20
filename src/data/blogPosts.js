const posts = [
  {
    id: 'first-year-mistakes',
    title: '8 Mistakes I Made in First Year of CSE',
    date: 'August 10, 2025',
    readTime: '4 min read',
    tag: 'College Life',
    excerpt: 'Straight up 8 things I messed up in first year — CGPA cutoff, web dev, DSA, gym, communication, and everything in between.',
    content: `
## 1. Not Starting the Basics of DSA Right from Day One

I postponed DSA thinking "I will do it later when college teaches it properly." Big mistake. First year has the least academic pressure and the most free time. If I had just started basic arrays, loops, and logic building in semester 1, I wouldn't be playing catch-up now.

## 2. Avoiding Frontend Web Dev (HTML, CSS, JS)

Frontend is the foundation where you actually build things you can see and interact with. I ignored HTML, CSS, and basic JavaScript in first year, thinking it was "too basic." In reality, web dev is what lets you build real portfolio projects early on and gain real confidence.

## 3. Avoiding Hackathons Because "I'm Not on That Level Yet"

Whenever a hackathon or college tech event came up, I skipped it thinking I wasn't skilled enough yet. That kept me isolated. Hackathons aren't just for winning — they're where you meet smart seniors, make peer connections, and see what real teams actually build in 24 hours.

## 4. Pulling All-Nighters Before Exams and Capping My CGPA at 8.0

I didn't study consistently throughout the semester and relied on last-night cramming. It got me an 8.0 CGPA, which felt okay until companies like JPMorgan came to hire in India with a strict 8.5 CGPA cutoff. I couldn't even sit for the online test. Keep your CGPA above 8.5 — it's your entry ticket.

## 5. Trying Everything and Not Mastering a Single Thing

I jumped from domain to domain: learning basic Python for 2 weeks, then some machine learning buzzwords, then app dev, then switching again. Dabbling in everything without reaching depth in anything left me with zero solid skills to show for it. Pick one stack and get genuinely good at it first.

## 6. Neglecting Physical Health and Skipping the Gym

I stayed glued to my chair or bed, skipped the gym, and had terrible sleep. Physical energy directly dictates mental focus. When you feel physically sluggish, sitting down to debug code or solve a tough problem feels ten times harder.

## 7. Skipping English Communication Classes and Speaking Tasks

I treated college communication and soft skills tasks as a joke or avoided speaking up because of hesitation. Now when it comes to presenting projects, group discussions, or explaining logic out loud, I feel the gap. Communication is 50% of the job — start practicing speaking early.

## 8. Not Having a Non-Negotiable Daily 1–2 Hours on My Laptop

I would code for 8 hours on a random Sunday and then touch zero code for the next 5 days. Consistency beats bursts every single time. If I had just sat down for a focused 1–2 hours every single day building or practicing, compounding would have taken care of the rest.

---

If you're in first or second year right now: don't repeat these. Fix your daily routine, keep your CGPA safe, pick one tech stack, and stay consistent.
    `
  },
  {
    id: 'what-i-learned-building-quicktools',
    title: 'What I Learned Building QuickToolsFree',
    date: 'May 10, 2026',
    readTime: '3 min read',
    tag: 'Project Breakdown',
    excerpt: 'Real things that broke, real things I figured out. No tutorial prepares you for your own bugs.',
    content: `
I built QuickToolsFree during semester break — a set of small web tools (Pomodoro timer, word counter, unit converter) in one place. No login, no ads, just tools.

Here's what actually happened during the build.

## The Timer Bug That Took 3 Hours

The Pomodoro timer had a bug where clicking pause and resume multiple times made it run faster and faster. Turns out every click was calling \`setInterval\` again without clearing the previous one. So I had 4 intervals all ticking at once.

Fix was just \`clearInterval\` before starting a new one. Obvious in hindsight. Not obvious when you're debugging at midnight wondering why your timer is counting seconds in 0.2 seconds.

## JavaScript Scope Bit Me Hard

Had a variable called \`time\` in two different functions. They weren't connected but I thought they were sharing state. Spent way too long logging values that made no sense until I realized they were completely separate variables with the same name.

Learned about module scope properly that day.

## CSS Always Takes Longer Than Expected

I planned 1 day for UI. Took 4. Mobile layout especially — things that looked fine on desktop were completely broken on phone. Flexbox direction, padding, font sizes — all needed separate handling.

Now I build mobile-first. Check on phone constantly, not after everything is done.

## What I'd Do Differently Next Time

- Plan the file structure before writing a single line of JS
- Write comments as you go — future you will not remember what past you was doing
- Break UI components into smaller reusable files early
    `
  },
  {
    id: 'what-am-i-doing-now',
    title: 'What I Am Doing Right Now (Current Focus)',
    date: 'August 12, 2026',
    readTime: '3 min read',
    tag: 'Current Journey',
    excerpt: 'Codeforces, LeetCode, daily GitHub commits, gym routine, and starting tech content creation on Instagram.',
    content: `
After making mistakes in my first year and figuring out what actually moves the needle, here is what I'm actively focusing on every single day right now:

## 1. Grinding Codeforces Along with LeetCode Consistently

I realized basic LeetCode alone isn't enough for speed and problem intuition. I'm actively participating in Codeforces rounds alongside daily LeetCode problems. Competing under timed contest pressure forces me to think fast, write bug-free code on the first attempt, and handle edge cases without relying on hints. It matters a lot for technical rounds.

## 2. Maintaining My GitHub Profile Daily

No more abandoning projects or keeping half-finished code sitting locally on my hard drive. Every meaningful feature, script, or project improvement gets pushed to GitHub with clean commit messages. A green contribution graph and public repositories are the best proof of work any student developer can have.

## 3. Prioritizing Physical Health & Going to the Gym

Coding for hours without movement wrecked my focus in the past. Now going to the gym consistently is a non-negotiable part of my daily routine. It clears brain fog, builds discipline, and gives me the physical stamina to sit and focus during heavy coding sessions.

## 4. Starting Content Creation on @trycatchadarsh

To fix my English communication and build public confidence, I started creating tech and developer content on Instagram ([@trycatchadarsh](https://www.instagram.com/trycatchadarsh/)). Speaking to the camera, explaining technical concepts simply, and sharing my real dev journey helps me get comfortable with communication — something I avoided for too long.

---

No overthinking, no domain hopping. Just showing up every single day with DSA contests, shipping code, working out, and putting myself out there.
    `
  }
];

export default posts;
