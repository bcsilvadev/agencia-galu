# admin-menus Specification

## Purpose
TBD - created by archiving change fix-admin-runtime-error. Update Purpose after archive.
## Requirements
### Requirement: Dashboard Stats
The admin dashboard MUST display real-time statistics from the database.

#### Scenario: View Dashboard
Given I am logged in as an admin
When I visit `/admin`
Then I see checks for "Contatos Pendentes", "Projetos Ativos", and "Parceiros"
And the numbers reflect the count of records in `messages` (unread), `portfolio_items`, and `partners` tables respectively.

### Requirement: Carousel Management
Admins MUST be able to manage the homepage carousel.

#### Scenario: List Carousel Items
Given I am on `/admin/carousel`
Then I see a list of carousel items and titles
Ordered by `display_order`

#### Scenario: Add Carousel Item
Given I am on `/admin/carousel`
When I upload an image and title
Then the item is saved to `carousel_items` and Storage
And the list is updated.

### Requirement: Partner Management
Admins MUST be able to manage partner logos.

#### Scenario: List Partners
Given I am on `/admin/partners`
Then I see a list of partner logos

#### Scenario: Add Partner
Given I am on `/admin/partners`
When I upload a logo and name
Then the partner is saved to `partners` table.

### Requirement: Portfolio Management
Admins MUST be able to manage portfolio projects.

#### Scenario: List Projects
Given I am on `/admin/portfolio`
Then I see a list of projects.

#### Scenario: Add Project
Given I am on `/admin/portfolio`
When I submit the form with title, description, and image
Then the project is saved to `portfolio_items`.

### Requirement: Settings Management
Admins MUST be able to manage site settings.

#### Scenario: Update Settings
Given I am on `/admin/settings`
When I update a value (e.g. WhatsApp number)
Then the `site_settings` table is updated.

