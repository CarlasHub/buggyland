# BuggyLand

BuggyLand is an intentionally broken accessibility lab. It covers all 86 active WCAG 2.2 success criteria with two documented failure fixtures per criterion (172 fixtures total) to benchmark automation and manual evaluation using realistic UI patterns. WCAG 2.2 removed success criterion 4.1.1, so it is intentionally excluded.

## Live Demo

**Explore BuggyLand here:**  
https://carlashub.github.io/buggyland/

Use this site to run automated accessibility tools and compare how different engines detect, report, or miss known issues.

## Why Testing Automation Tools Matters

Automated checks are often the first line of defence for accessibility quality. Testing these tools against known failures helps teams understand:

- Which issues tools reliably detect  
- Where false positives or false negatives appear  
- How well reports map to WCAG criteria and real user impact  

This makes it easier to tune rule sets, improve configuration, and ensure human audits focus on the gaps automation cannot cover.

## What to Expect from Automation Testing

When a tool scans this site, expect:

- Two documented failure fixtures per active WCAG 2.2 success criterion, clearly exposed in the UI  
- A mix of common and edge case failures that may or may not be detected  
- Results that can be compared across tools for coverage depth and accuracy  

If a tool reports zero issues, that strongly suggests the page is not being parsed correctly or critical rules are missing.

## Pages

- `index.html`  
  WCAG 2.2 Level A and AA issues

- `page2.html`  
  WCAG 2.2 Level AAA issues

## Contributing

BuggyLand is designed to grow.

Contributors are welcome to add new broken patterns, refine existing examples, or improve documentation clarity. The goal is to build a shared reference space for testing, learning, and benchmarking accessibility automation in the real world.

Feel free to submit pull requests or propose new scenarios that reflect issues commonly found in production systems.
