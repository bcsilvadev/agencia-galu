# Spec: Public View

## MODIFIED Requirements

### Requirement: Landing Page Layout
The landing page MUST display all public sections, populated with dynamic data from the database.

#### Scenario: Displaying Carousel
- **Given** there are active items in `carousel_items`
- **When** the user visits the landing page
- **Then** the Hero section displays the images and titles from the database in the correct `display_order`

#### Scenario: Displaying Partners
- **Given** there are partners in the `partners` table
- **When** the user scrolls to the Partners section
- **Then** the logos are displayed

#### Scenario: Displaying Portfolio
- **Given** portfolio items exist
- **When** viewing the Portfolio section
- **Then** the projects are shown with their images, titles, and descriptions

#### Scenario: Mission Statistics
- **Given** X partners and Y portfolio items in the database
- **When** looking at the "Our Mission" section
- **Then** the text displays the correct counts (e.g. "+X Partners", "+Y Projects")

#### Scenario: Footer Contacts
- **Given** `site_settings` contains `whatsapp` and `email`
- **When** viewing the footer
- **Then** the contact links use the values from the database
