# manage-content Specification

## Purpose
TBD - created by archiving change create-landing-page-system. Update Purpose after archive.
## Requirements
### Requirement: Carousel Management
The system MUST allow admins to manage carousel slides using database persistence.

#### Scenario: View Carousel Items
Given I am an authenticated admin
When I visit the carousel management page
Then I see a list of current carousel slides fetched from the database

#### Scenario: Add Carousel Slide
Given I am an authenticated admin
When I submit the "New Slide" form with an image and title
Then the new slide is saved to the database
And it appears in the list

#### Scenario: Delete Carousel Slide
Given I am an authenticated admin
When I click delete on a slide
Then it is removed from the database and the list

### Requirement: Portfolio Management
The system MUST allow admins to manage portfolio items using database persistence.

#### Scenario: View Portfolio
Given I am an authenticated admin
When I visit the portfolio page
Then I see a grid of portfolio items from the database

#### Scenario: Add Portfolio Item
Given I am an authenticated admin
When I submit the portfolio form
Then the item is saved to the database

### Requirement: Partner Management
The system MUST allow admins to manage partner logos using database persistence.

#### Scenario: View Partners
Given I am an authenticated admin
When I visit the partners page
Then I see the list of active partners

### Requirement: Site Information & Inquiries
The system MUST allow admins to view messages and update settings.

#### Scenario: View Inbox
Given I am an authenticated admin
When I visit the inbox
Then I see a list of messages from the database

#### Scenario: Update Settings
Given I am an authenticated admin
When I save a new WhatsApp number
Then the `site_settings` table is updated

