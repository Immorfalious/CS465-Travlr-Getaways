# CS 499 Milestone Two changes

This is the software design and engineering update for my Travlr Getaways project. I wanted to separate input checks and database calls from the controllers rather than having all of that work mixed together.

The trip API now checks required fields, dates, and prices before saving. Trip codes can't be changed through an update, and extra fields get rejected. The service layer handles saving and duplicate codes, while the controllers deal with HTTP responses.

The tests check valid/invalid trip input and how the service responds to creates and edits. They're unit tests using a fake model; I still need to test the complete application with MongoDB and the Angular admin app.

The original coursework is on the main branch. This branch has my CS 499 enhancements, including additional comments requested during instructor feedback.
