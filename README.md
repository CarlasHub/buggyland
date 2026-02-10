# BuggyLand

BuggyLand is an intentionally broken accessibility lab. Each section documents a WCAG 2.2 success criterion violation to benchmark automation tool performance with realistic UI patterns.

## Why Testing Automation Tools Matters

Automated checks are often the first line of defense for accessibility quality. Testing these tools against known failures helps teams understand:
- Which issues the tools reliably detect
- Where false positives or false negatives appear
- How well reports map to WCAG criteria and real user impact

This makes it easier to improve tool configuration, tune rules, and ensure human audits focus on the gaps automation cannot cover.

## What to Expect from Automation Testing

When a tool scans this site, you should expect:
- Multiple violations per WCAG criterion, clearly labeled in the UI
- A mix of common and edge-case failures that may or may not be detected
- Results that can be compared across tools for coverage depth and accuracy

If a tool reports zero issues, that is a strong signal the tool is not parsing the page correctly or is missing critical rule coverage.

## Pages

- `index.html` - WCAG 2.2 Level A and AA issues
- `page2.html` - WCAG 2.2 Level AAA issues
