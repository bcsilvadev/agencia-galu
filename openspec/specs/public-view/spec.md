# public-view Specification

## Purpose
TBD - created by archiving change create-landing-page-system. Update Purpose after archive.
## Requirements
### Requirement: Landing Page Layout
The landing page MUST display all public sections.

#### Scenario: View Homepage
Given I visit the root URL
Then I see the "Impacto Galu" landing page
And the Hero Carousel is visible
And the Portfolio section is below it
And the Partner Ticker is moving
And the Contact Form is at the bottom

### Requirement: Design System Implementation
The site MUST use the defined design system.

#### Scenario: Visual Identity
Given I am on any page
Then the primary color matches the Galu Neon Green (#DFFF00)
And the background is dark (#0a0a0a)
And the typography uses the defined display and body fonts

### Requirement: Interactive Elements
The site MUST support interactive elements like forms.

#### Scenario: Submit Contact Form
Given I am a visitor
When I fill out the contact form and submit
Then I see a success message
And the data is saved to the database

