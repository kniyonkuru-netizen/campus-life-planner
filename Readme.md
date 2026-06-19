<<<<<<< HEAD
# Campus Life Planner

A responsive and accessible web application that helps students organize tasks, events, and study schedules. Built with HTML, CSS, and JavaScript using a mobile-first approach and local storage for data persistence.

Deployment link : https://kniyonkuru-netizen.github.io/campus-life-planner/
video link : https://docs.google.com/videos/d/1g81jLpM9UW_EAHX-qdX2iKOiNxestHl6N6G7iGXDNvg/edit?scene=id.p#scene=id.p


## Features

* Add, edit, and delete tasks/events
* Sort by title, due date, and duration
* Live regex search with match highlighting
* Dashboard statistics:

  * Total tasks
  * Total study duration
  * Most-used tag
  * Last 7 days activity trend
* Duration unit conversion (minutes ↔ hours)
* JSON import/export with validation
* localStorage data persistence
* Responsive design for mobile, tablet, and desktop

## Regex Validation

| Field          | Pattern                         |                        |        |          |
| -------------- | ------------------------------- | ---------------------- | ------ | -------- |
| Title          | `^\S(?:.*\S)?$`                 |                        |        |          |
| Duration       | `^(0                            | [1-9]\d*)(.\d{1,2})?$` |        |          |
| Date           | `^\d{4}-(0[1-9]                 | 1[0-2])-(0[1-9]        | [12]\d | 3[01])$` |
| Tag            | `^[A-Za-z]+(?:[ -][A-Za-z]+)*$` |                        |        |          |
| Advanced Regex | `\b(\w+)\s+\1\b`                |                        |        |          |

## Keyboard Navigation

| Key         | Action           |
| ----------- | ---------------- |
| Tab         | Move forward     |
| Shift + Tab | Move backward    |
| Enter       | Submit form      |
| Space       | Activate buttons |
| Esc         | Close dialogs    |

## Accessibility

* Semantic HTML landmarks
* Skip-to-content link
* Visible keyboard focus indicators
* ARIA live regions for status messages
* Keyboard-only navigation support
* WCAG-compliant color contrast

## Testing

Open `tests.html` to run regex validation tests and verify form validation rules.

## Technologies Used

* HTML5
* CSS
* JavaScript 
* JSON
=======
# Campus Life Planner

A responsive and accessible web application that helps students organize tasks, events, and study schedules. Built with HTML, CSS, and JavaScript using a mobile-first approach and local storage for data persistence.



## Features

* Add, edit, and delete tasks/events
* Sort by title, due date, and duration
* Live regex search with match highlighting
* Dashboard statistics:

  * Total tasks
  * Total study duration
  * Most-used tag
  * Last 7 days activity trend
* Duration unit conversion (minutes ↔ hours)
* JSON import/export with validation
* localStorage data persistence
* Responsive design for mobile, tablet, and desktop

## Regex Validation

| Field          | Pattern                         |                        |        |          |
| -------------- | ------------------------------- | ---------------------- | ------ | -------- |
| Title          | `^\S(?:.*\S)?$`                 |                        |        |          |
| Duration       | `^(0                            | [1-9]\d*)(.\d{1,2})?$` |        |          |
| Date           | `^\d{4}-(0[1-9]                 | 1[0-2])-(0[1-9]        | [12]\d | 3[01])$` |
| Tag            | `^[A-Za-z]+(?:[ -][A-Za-z]+)*$` |                        |        |          |
| Advanced Regex | `\b(\w+)\s+\1\b`                |                        |        |          |

## Keyboard Navigation

| Key         | Action           |
| ----------- | ---------------- |
| Tab         | Move forward     |
| Shift + Tab | Move backward    |
| Enter       | Submit form      |
| Space       | Activate buttons |
| Esc         | Close dialogs    |

## Accessibility

* Semantic HTML landmarks
* Skip-to-content link
* Visible keyboard focus indicators
* ARIA live regions for status messages
* Keyboard-only navigation support
* WCAG-compliant color contrast

## Testing

Open `tests.html` to run regex validation tests and verify form validation rules.

## Technologies Used

* HTML5
* CSS
* JavaScript 
* JSON
>>>>>>> fe43497 ( added  asset)
