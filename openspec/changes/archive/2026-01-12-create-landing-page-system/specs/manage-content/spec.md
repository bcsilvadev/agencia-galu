# Manage Content Spec

## ADDED Requirements

### Requirement: Carousel Management
The system MUST allow admins to manage carousel slides.

#### Scenario: Add new carousel slide
Given I am an authenticated admin
When I upload an image and enter a title "New Campaign"
Then the slide appears in the homepage carousel

### Requirement: Portfolio Management
The system MUST allow admins to manage portfolio items.

#### Scenario: Add portfolio item
Given I am an authenticated admin
When I upload a project image and details
Then it appears in the portfolio grid

#### Scenario: Reorder portfolio
Given I am an admin
When I change the order of portfolio items
Then the public site reflects the new order

### Requirement: Partner Management
The system MUST allow admins to manage partner logos.

#### Scenario: Manage partners
Given I am an admin
When I upload a partner logo
Then it is added to the partner ticker

### Requirement: Site Information & Inquiries
The system MUST allow admins to update site contact information.

#### Scenario: Update contact info
Given I am an admin
When I update the WhatsApp number
Then the floating action button allows users to message the new number

#### Scenario: View Form Submissions
Given a user submitted the contact form
When I visit the admin inbox
Then I see the new message details
