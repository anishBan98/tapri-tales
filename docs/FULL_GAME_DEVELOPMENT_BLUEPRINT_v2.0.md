# TAPRI TALES

## Full Game Development Blueprint --- Master Design v2.0

**Product direction:** Complete single-player online game\
**Genre:** Story-driven strategy arcade with light business simulation\
**Setting:** Gulabganj, fictional Indian small town, 2001\
**Core establishment:** Lakshmi Tea Stall --- a tiny hole-in-the-wall
tea corner\
**Protagonist:** Aman, 27\
**Campaign format:** Five in-game days\
**Initial campaign library:** Six distinct scenarios\
**Target campaign duration:** 60--90 minutes\
**Visual direction:** Nostalgic, hand-painted 2D Indian storybook
illustration\
**Core promise:** A small tea corner, a lively neighbourhood,
consequential choices and stories worth replaying.

------------------------------------------------------------------------

# 1. Executive Decision

Tapri Tales will use **five-day campaigns as its standard format**.

This is a deliberate product decision, not a shortcut.

The target audience is students and casual strategy-game players who
should be able to complete a satisfying story in one sitting and
immediately want to try another. Five days create a compact narrative
arc, reduce repetition and make multiple campaigns more attractive.

A campaign should take approximately 60--90 minutes, with each in-game
day lasting around 12--18 minutes. Players can save and resume at any
time.

Longer special campaigns may be introduced later, but the standard
experience remains five days.

## 1.1 Five-act campaign structure

  -----------------------------------------------------------------------
  Day               Act               Purpose           Player experience
  ----------------- ----------------- ----------------- -----------------
  1                 Nayi Shuruaat     Discovery         Understand the
                                                        situation and
                                                        make the first
                                                        meaningful choice

  2                 Gali Gali Mein    Exploration       Meet people,
                                                        investigate,
                                                        build
                                                        relationships and
                                                        identify
                                                        opportunities

  3                 Bawaal            Complication      A major
                                                        development
                                                        disrupts the
                                                        plan; earlier
                                                        choices begin to
                                                        matter

  4                 Faisla            Commitment        Make a
                                                        consequential
                                                        decision,
                                                        negotiate or
                                                        prepare for the
                                                        final event

  5                 Anjaam            Resolution        Face the final
                                                        challenge and
                                                        receive a
                                                        branching ending
  -----------------------------------------------------------------------

Each day must have a distinct dramatic and gameplay purpose. Do not fill
days with repetitive stock purchases and generic customer queues.

## 1.2 What makes a campaign complete?

Every campaign needs:

-   A clear central conflict.
-   A personal stake for Aman.
-   Three to five featured characters.
-   Two or three secondary character arcs.
-   One distinctive gameplay mechanic or challenge.
-   At least three consequential decision points.
-   A final event.
-   Multiple authored endings.
-   A short epilogue that reflects the player's choices.

------------------------------------------------------------------------

# 2. Product Vision and Design Pillars

Tapri Tales is not a conventional business simulator. It is a
story-driven strategy arcade game in which business decisions emerge
naturally from daily life.

## Pillar 1 --- The neighbourhood is the protagonist too

Gulabganj must feel like a living place. Characters have their own
relationships, ambitions, disagreements and routines. The player is
important, but the world does not exist only to serve the player.

## Pillar 2 --- Gameplay must be fun without the story

Serving chai, handling a rush, negotiating with suppliers and making
decisions must be enjoyable activities in their own right. Dialogue
cannot be used to disguise weak mechanics.

## Pillar 3 --- Every choice has a trade-off

There should rarely be a universally correct option. A good decision in
one context may be poor in another. The player should understand the
risks without being told which choice is optimal.

## Pillar 4 --- Short, complete and replayable

Campaigns are compact, have clear endings and support different
approaches. Replayability comes from meaningful variation, not grinding.

## Pillar 5 --- Strategy is experienced, not taught

The game naturally involves pricing, working capital, capacity,
negotiation, competition, partnerships, reputation, risk and resource
allocation. Do not turn these into textbook questions.

## Pillar 6 --- AI makes the world responsive, not arbitrary

AI supports dialogue and narrative variation. The deterministic game
engine controls rules, state, economy, scoring and outcomes.

------------------------------------------------------------------------

# 3. World and Establishment

## 3.1 Gulabganj

Gulabganj is a fictional Indian small town in 2001. It has an old
bazaar, college, railway station, cinema, municipal office, residential
neighbourhoods and a public ground.

The town is at a transition point. Traditional businesses remain
important, but new competitors, changing aspirations and redevelopment
plans are creating tension.

The setting should have a coherent North Indian bazaar-town identity,
with individual family histories and regional influences handled
thoughtfully rather than as stereotypes.

The year 2001 supports a tactile, pre-smartphone world: handwritten
ledgers, newspapers, landline calls, letters, radio, public notices,
local cable television and face-to-face conversations.

## 3.2 Locations

  Location        Role in the game
  --------------- ------------------------------------------------
  Nukkad Chowk    Lakshmi Tea Stall, regulars and gossip
  Purana Bazaar   Suppliers, vendors and commercial negotiations
  College Gali    Students, trends and youth culture
  Station Road    Commuters, rushes and bulk orders
  Purani Basti    Families and community relationships
  Naya Maidan     Cricket, fairs and public events

Locations unlock through campaign progression and story conditions. The
map should be an interactive board, not a large empty world.

## 3.3 Lakshmi Tea Stall: definitive physical design

Lakshmi Tea Stall is a **tiny hole-in-the-wall tea corner** in an old
bazaar building. It is not a café, restaurant or large roadside stall.

Its history:

-   1979: Raghu Kaka begins with a small mobile tea cart.
-   Over time: He establishes a permanent space in an old bazaar
    building.
-   2001: It operates from a small street-facing recess in the
    building's wall.

The shop is named after Raghu Kaka's mother, Lakshmi Devi.

### Physical layout

-   A small street-facing opening.
-   A weathered wooden counter.
-   A narrow preparation nook.
-   Stove, kettle, pans and limited working surface.
-   Wall shelves with tea tins, sugar, glasses and jars.
-   Under-counter storage.
-   A tiny rear washing and storage area.
-   One or two benches or stools outside.
-   A hand-painted signboard and small menu board.

The tight footprint is a gameplay constraint. Preparation capacity,
storage, heat, queue management and seating all matter.

### Upgrade philosophy

Upgrades improve the tiny establishment without turning it into a café.

  Upgrade                     Benefit
  --------------------------- ------------------------------
  Better stove                Faster preparation
  Larger kettle               More chai per batch
  Better storage tins         Less spoilage
  Improved counter            Faster service
  Samosa warmer               Keeps samosas fresh and warm
  Extra outside bench         More seating
  Better awning               Weather protection
  Signboard                   Better visibility
  Extra preparation surface   More food capacity
  Small refrigerator          Better milk storage

A later story may unlock an adjoining space or separate event counter,
but the original tea corner remains recognisably small.

------------------------------------------------------------------------

# 4. Protagonist and Character System

## 4.1 Aman

Aman is 27, grew up in Gulabganj and left for Kolkata after graduation.
He worked in a small distribution and operations company, but lost his
job during a restructuring.

He returns home uncertain about his next step. Raghu Kaka, an old family
acquaintance, offers him a temporary opportunity to run Lakshmi Tea
Stall.

Aman understands basic operations and people but does not know how to
run a tea stall. He must learn the business and reconnect with the town.

His father Prakash prefers a stable job. His mother Meena quietly
supports him. Raghu Kaka sees potential but does not impose his own
ambitions.

Aman's personality emerges through decisions rather than a
character-class selection.

Underlying tendencies: - Conservative or adventurous. - Transactional or
empathetic. - Cautious or aggressive. - Independent or collaborative.

These tendencies can shape dialogue and opportunities but must not lock
the player into a narrow build.

## 4.2 Core cast

  -----------------------------------------------------------------------
  Character               Role                    Personal tension
  ----------------------- ----------------------- -----------------------
  Raghu Kaka              Original owner          Holding on versus
                                                  letting go

  Sushila Kaki            Helps run the stall     Security versus risk

  Bunty                   College student         Cricket dream versus
                                                  family expectations

  Gudiya                  Aspiring entrepreneur   Independence versus
                                                  social expectations

  Mishra Dada             Retired teacher         Nostalgia versus change

  Gupta Ji                Kirana supplier         Tradition versus
                                                  modernisation

  Kamla Mausi             Snack vendor and samosa Cooperation versus
                          supplier                competition

  Chhotu Lal              Rival tea seller        Ambition versus
                                                  reputation

  Salim Bhai              Auto driver and regular Financial stability and
                                                  independence
  -----------------------------------------------------------------------

Supporting characters include Tiwari Ji, Ananya Madam, Pappu Mechanic,
Postman Chacha, Chintu, Verma Ji and Aman's parents.

The first full release should prioritise a smaller number of fully
developed characters rather than shallowly simulating everyone.

## 4.3 Relationships

Use three internal relationship dimensions:

-   **Trust:** Does the character believe and rely on Aman?
-   **Warmth:** Does the character feel personally connected?
-   **Respect:** Does the character value Aman's judgement?

Track promises, debts, favours, secrets and unresolved conflicts as
story flags.

Do not display every number. Show relationships through dialogue,
gestures, availability and journal updates.

## 4.4 Character independence

Characters have goals and relationships that exist outside Aman. For
example:

-   Raghu Kaka and Mishra Dada are old friends.
-   Gupta Ji and Kamla Mausi compete for customers but may cooperate.
-   Bunty and Gudiya are friends with different ambitions.
-   Salim Bhai and Chhotu Lal have an unresolved disagreement.

The player's actions can influence these relationships, but cannot
control every character's life.

------------------------------------------------------------------------

# 5. Campaign Library

The initial game contains six authored campaigns. Each uses the five-day
structure but has its own strategic mechanic, emotional theme and final
event.

## Campaign 1 --- The Bazaar Is Changing

**Theme:** Community, negotiation and change.

The municipality announces redevelopment of Purana Bazaar. Lakshmi Tea
Stall and neighbouring businesses may be relocated.

**Core question:** Preserve the old bazaar, negotiate a better
arrangement or embrace the opportunity to modernise?

**Featured characters:** Raghu Kaka, Gupta Ji, Mishra Dada, Kamla Mausi,
Tiwari Ji, Chhotu Lal and Verma Ji.

**Unique gameplay:** Gather information, build alliances, manage
supplier uncertainty and prepare for a public meeting.

**Five-day arc:**

1.  A redevelopment notice appears.
2.  Aman visits shopkeepers and discovers competing views.
3.  A setback exposes divisions among the businesses.
4.  Aman chooses a negotiation or resistance strategy.
5.  The public decision and its consequences unfold.

**Possible endings:** Bazaar preserved; favourable relocation; Lakshmi
Tea Stall relocates and prospers; business succeeds but relationships
fracture; campaign ends in a difficult compromise.

## Campaign 2 --- Sunday Ka Final

**Theme:** Community, sponsorship and event operations.

Bunty's cricket team reaches the Gulabganj Cricket Cup final. He asks
Aman to sponsor the team, but the stall needs money for repairs.

**Unique gameplay:** Event catering, demand forecasting, temporary
staffing and high-volume service.

**Five-day arc:**

1.  Bunty asks for sponsorship.
2.  Aman investigates the event opportunity and team situation.
3.  A player dispute or supply issue creates complications.
4.  Aman commits resources and prepares the stall or event counter.
5.  The final takes place; the result and community response are
    resolved.

**Possible endings:** Team wins; team loses but relationships
strengthen; event becomes profitable; overinvestment creates financial
pressure.

## Campaign 3 --- Shaadi Ka Season

**Theme:** Capacity, quality and risk.

A family offers Lakshmi Tea Stall a large wedding order. It could be the
biggest opportunity Raghu Kaka has seen, but the order may overwhelm the
tiny operation.

**Unique gameplay:** Contract negotiation, bulk buying, staffing,
production sequencing and quality control.

**Five-day arc:**

1.  The wedding order arrives.
2.  Aman negotiates scope, price and payment.
3.  A supplier or staffing complication appears.
4.  Aman chooses what to prepare, outsource or decline.
5.  Wedding service and settlement determine the ending.

**Possible endings:** Successful catering; reputational damage;
long-term catering relationship; payment dispute.

## Campaign 4 --- Chhotu Lal Ka Challenge

**Theme:** Competition and differentiation.

Chhotu Lal opens a competing tea stall with better equipment and
aggressive pricing. Customers begin shifting.

**Unique gameplay:** Customer preference discovery, menu strategy,
pricing, quality and service speed.

**Five-day arc:**

1.  The competitor launches.
2.  Aman discovers why customers are switching.
3.  A price move or supplier development changes the contest.
4.  Aman commits to price, quality, speed, loyalty or collaboration.
5.  The competitive outcome is revealed.

**Possible endings:** Lakshmi becomes the neighbourhood favourite; both
businesses find different segments; the rivals collaborate; a price war
harms both.

## Campaign 5 --- Gudiya Ka Sapna

**Theme:** Partnership, investment and trust.

Gudiya wants to start a small printing and design business but lacks
capital and customers. Lakshmi Tea Stall also needs investment.

**Unique gameplay:** Small investment decisions, partnership terms,
customer introductions and promotion.

**Five-day arc:**

1.  Gudiya reveals her plan.
2.  Aman investigates the opportunity and her capabilities.
3.  A family or financial complication emerges.
4.  Aman chooses whether and how to support her.
5.  The venture's first result and relationship outcome are revealed.

**Possible endings:** Gudiya starts independently; she becomes a
partner; partnership fails but friendship survives; Aman overcommits.

## Campaign 6 --- Baarish Aur Bawaal

**Theme:** Resilience, resourcefulness and community.

Heavy monsoon rain disrupts deliveries and floods parts of town. The tea
stall becomes a refuge.

**Unique gameplay:** Protect inventory, manage power disruption, adapt
the menu, handle emergency demand and help stranded residents.

**Five-day arc:**

1.  Weather warnings and early disruption.
2.  Deliveries become uncertain.
3.  Flooding or power failure creates a crisis.
4.  Aman chooses how to allocate scarce supplies and support.
5.  The town recovers and the stall's legacy is revealed.

**Possible endings:** Community symbol; financially protected but less
trusted; new relationships; losses followed by long-term loyalty.

------------------------------------------------------------------------

# 6. Daily Gameplay: The Core Loop

Every campaign uses the same underlying daily loop, but the scenario
changes what matters.

## Phase A --- Subah: Plan

The player: - Reviews cash and stock. - Checks weather and known local
events. - Buys or arranges supplies. - Chooses the day's menu or
special. - Sets prices within sensible bounds. - Selects an operational
priority.

## Phase B --- Dukaan Khuli: Operate

The player: - Serves customers. - Prepares chai and food. - Handles
queues. - Prioritises orders. - Plays short arcade challenges. -
Responds to special requests.

## Phase C --- Gulabganj: Explore

The player: - Visits a location. - Meets a character. - Negotiates. -
Investigates a rumour. - Improves the stall. - Completes a campaign
objective.

## Phase D --- Dukaan Band: Reflect

The game: - Settles revenue and costs. - Updates inventory and
wastage. - Applies relationship and story changes. - Shows important
consequences. - Introduces the next day's developments.

The four phases should not feel like four mandatory menus. Use a natural
sequence with compact transitions. Some campaign days may compress
operations or replace exploration with a major story event.

------------------------------------------------------------------------

# 7. Time and Action Economy

Recommended baseline:

-   Three major actions per day.
-   One free minor interaction.
-   Business service is a separate phase.
-   Certain events may grant a bonus action.
-   Emergencies may consume an action only when clearly telegraphed.

Examples of major actions: - Visit Gupta Ji. - Negotiate a supply
deal. - Investigate the redevelopment notice. - Repair the stove. -
Collaborate with Gudiya. - Promote a menu special. - Visit a new
location.

Three actions create scarcity without making the player feel unable to
do anything. Campaign balance should ensure that every day has at least
one viable path forward.

------------------------------------------------------------------------

# 8. Business Simulation and Economy

## 8.1 Resources

  Resource        Purpose
  --------------- --------------------------------------------------
  Cash            Purchases, repairs and survival
  Inventory       Ingredients and products
  Time            Actions and service capacity
  Reputation      Public perception
  Relationships   Access to information, support and opportunities

Avoid adding energy, stress, staff morale or other meters unless
playtesting proves they create a necessary decision.

## 8.2 Business health dimensions

The campaign report uses five dimensions:

-   Wealth.
-   Reputation.
-   Loyalty.
-   Operations.
-   Growth.

These are summary indicators derived from the simulation, not five
additional resources.

## 8.3 Menu

  Category   Products
  ---------- ---------------------------------------------
  Chai       Cutting, Kadak, Masala, Adrak
  Bread      Bun Maska, Butter Toast, Malai Toast
  Snacks     **Samosa**, Khari, Khasta Kachori, Biscuits
  Eggs       Anda Garam, Omelette Pav
  Specials   Seasonal products and combos

Samosa is a core product.

## 8.4 Samosa supply strategy

Initially, Lakshmi Tea Stall sources fresh samosas from Kamla Mausi.

The player may: - Negotiate wholesale pricing. - Agree to exclusive
supply. - Buy on credit. - Help Kamla Mausi improve production. - Source
from another vendor. - Eventually invest in making samosas in-house.

In-house production requires equipment, ingredients, preparation time
and capacity. It should not automatically be the best choice.

## 8.5 Inventory

Track only meaningful ingredients:

-   Milk.
-   Tea leaves.
-   Sugar.
-   Ginger and spices.
-   Bread and butter.
-   Eggs.
-   Samosas.
-   Dry snacks.
-   Oil and basic preparation ingredients.

Freshness and wastage matter. Warn the player before likely shortages or
spoilage.

## 8.6 Demand

Demand depends on: - Time of day. - Weather. - Local events. - Customer
preferences. - Price. - Product quality. - Reputation. - Competitor
activity.

Use understandable indicators rather than exposing complex formulas.

## 8.7 Pricing

Students may be price-sensitive; office-goers may value speed; regulars
may value consistency; some customers may pay more for quality.

Price increases can improve margin but damage trust. Discounts may
increase demand but reduce margin.

The player should see a concise indication of likely demand and the main
trade-off.

------------------------------------------------------------------------

# 9. Customer Service and Arcade Mechanics

## 9.1 Customers

Customers have preferences and behaviour patterns.

  Customer       Preference                      Behaviour
  -------------- ------------------------------- -----------------------------
  Mishra Dada    Kadak chai                      Patient, values consistency
  Bunty          Affordable chai and bun maska   Price-sensitive
  Ananya Madam   Quick service                   Values reliability
  Salim Bhai     Strong masala chai              Loyal regular
  Gupta Ji       Cutting chai                    Notices quality and price

Not every customer interaction should become a long conversation. Most
should be quick. Important characters occasionally create memorable
scenes.

## 9.2 Mini-games

  -----------------------------------------------------------------------
  Mini-game               Core activity           Simulation result
  ----------------------- ----------------------- -----------------------
  Chai Master             Pour accurately and     Quality, wastage, speed
                          avoid spills            

  Nashta Express          Prepare orders in       Food quality and
                          sequence                throughput

  Bhav Taal               Negotiate with a        Price, terms,
                          supplier                relationship

  Rush Hour               Prioritise a queue      Throughput and
                                                  satisfaction

  Stock Master            Arrange stock and       Wastage and efficiency
                          predict demand          
  -----------------------------------------------------------------------

Each mini-game should last approximately 30--90 seconds.

The complete game should launch with at least four polished mini-games.
Stock Master can be a fifth if it proves fun and distinct.

Provide an assisted or lower-pressure mode. A player's difficulty with a
reflex mini-game should not make a story campaign impossible.

------------------------------------------------------------------------

# 10. Decisions, Consequences and Recovery

Every major decision presents: 1. Situation. 2. Available choices. 3.
Potential hits. 4. Potential misses. 5. Consequence and explanation.

Do not show numerical probabilities or identify a recommended answer.

Example: Bunty asks for ₹500 for college fees.

-   Give him the money: builds trust, reduces cash and creates repayment
    uncertainty.
-   Refuse politely: protects cash but may damage the relationship.
-   Offer part-time work: creates support but requires training and
    scheduling.

## Consequence timing

  Type          Example
  ------------- -----------------------------------------------
  Immediate     Cash decreases
  Medium-term   Customer loyalty changes over subsequent days
  Long-term     Character arc or ending changes

## Fail-forward rules

-   Warn before critical shortages.
-   Never let one random event destroy a campaign.
-   Provide at least one recovery route.
-   Allow costly compromises.
-   Explain why a setback occurred.
-   Record promises and obligations in the diary.
-   Do not make a campaign unwinnable because the player missed one
    optional character interaction.

Failure should create a different story, not simply stop the game.

------------------------------------------------------------------------

# 11. Story and AI Architecture

Use three narrative layers.

## Layer 1 --- Authored main story

The central plot, key scenes, turning points, major decisions and
endings are authored and tested.

## Layer 2 --- Dynamic character stories

Character dialogue and interactions adapt to goals, memory,
relationships and campaign state.

## Layer 3 --- Everyday incidents

Small customer interactions, ambient conversations and local happenings
vary between runs.

## AI may

-   Generate bounded dialogue variants.
-   Refer to remembered events.
-   Create contextual ambient conversations.
-   Vary non-critical incidents.
-   Adjust phrasing to the character's current state.

## The deterministic game engine must control

-   Cash and inventory.
-   Demand and prices.
-   Action-point consumption.
-   Relationships and obligations.
-   Event eligibility.
-   Scoring.
-   Campaign progression.
-   Endings.

AI must never directly invent or modify financial outcomes, rules or
irreversible story facts.

Every essential scene must have authored fallback dialogue. The game
remains playable if AI is unavailable.

## Character memory

Store significant events, not every sentence.

Example --- Bunty: - Aman helped with college fees. - Aman declined an
earlier sponsorship request. - Bunty introduced three customers. - Bunty
promised to repay the loan. - Bunty is preparing for the cricket final.

Dialogue must respect what a character actually knows.

------------------------------------------------------------------------

# 12. Ambition Cards and Replayability

Every campaign begins with one primary ambition card.

  Ambition                      Focus
  ----------------------------- -----------------------------------
  The Neighbourhood Favourite   Loyalty and reputation
  Paisa Hi Paisa                Financial strength
  The Master Chaiwala           Quality and operations
  The Expansionist              Growth
  The People's Champion         Community impact
  The Comeback                  Turn around a struggling business
  The Social Adda               Become a neighbourhood hub

The campaign scenario and ambition must be compatible.

One primary ambition and no more than two active secondary objectives
should be shown at a time.

Secondary objectives may include: - Earn a target amount within two
days. - Keep Bunty's trust. - Complete a wedding order. - Avoid taking
new credit. - Introduce a menu item. - Help Gudiya find her first
customer.

------------------------------------------------------------------------

# 13. Endings and Campaign Report

A campaign has two separate outcomes:

1.  How the central storyline resolves.
2.  Whether the player's ambition is achieved.

Possible broad outcome labels: - Thriving. - Resilient. - Bittersweet. -
Missed opportunity. - Recovery.

The ending report includes: - Final cash and financial performance. -
Five-dimensional spider chart. - Reputation and loyalty. - Operational
performance. - Important decisions. - Character outcomes. - Promises
kept and broken. - Story ending. - A short narrative epilogue.

Do not collapse the campaign into a single score.

------------------------------------------------------------------------

# 14. Meta-Progression

Between campaigns, players build **Gulabganj Ki Yaadein**.

Unlocks may include: - New campaigns. - Additional ambition cards. -
Recipes and menu specials. - Character backstories. - Alternative
starting conditions. - New neighbourhood locations. - Arcade
challenges. - Cosmetic stall customisations.

Avoid grinding, pay-to-win systems and unlocks that make the player
repeat the same task excessively.

------------------------------------------------------------------------

# 15. Interface and Visual Design

## Visual direction

-   Hand-painted 2D storybook illustration.
-   Indian small-town environment.
-   Earthy ochre, terracotta, faded green, cream and muted blue.
-   Distinct character silhouettes, faces, clothing and posture.
-   Custom old-school Indian-inspired English lettering for headings and
    signboards.
-   Clean functional typography for dialogue, controls and numbers.

Characters must look genuinely different in age, build, facial
structure, hairstyle, clothing and expression.

## Three main screens

**Tapri screen** - Lakshmi Tea Stall illustration. - Customers and
orders. - Cash and stock. - Context-sensitive interactions.

**Gulabganj screen** - Illustrated town map. - Locations and
characters. - Events and opportunities. - Available actions.

**Diary screen** - Campaign objective. - Character relationships. -
Important memories. - Active storylines. - Ambition card. - Previous
decisions and promises.

Keep the UI spacious. Use progressive disclosure. Do not place every
meter and panel on one screen.

Design for desktop and mobile from the beginning. Controls and layouts
should adapt to touch and pointer input.

------------------------------------------------------------------------

# 16. Full Game Content Scope

The intended complete release should include:

  -----------------------------------------------------------------------
  Content                             Target scope
  ----------------------------------- -----------------------------------
  Campaigns                           6 authored campaigns

  Standard campaign length            5 days

  Core characters                     9 developed characters

  Supporting cast                     7 or more

  Locations                           6

  Ambition cards                      7 or more

  Mini-games                          4 polished at launch, fifth if
                                      validated

  Menu products                       12--15 including specials

  Major decision points               At least 3 per campaign

  Endings                             At least 3 meaningful outcomes per
                                      campaign

  Character arcs                      2--3 featured per campaign

  Daily incidents                     A curated pool with campaign
                                      eligibility

  Save system                         Save/resume across campaigns

  Accessibility                       Adjustable text, audio, input and
                                      mini-game difficulty
  -----------------------------------------------------------------------

These are content targets, not a demand to create hundreds of shallow
variations. Quality and coherence take precedence over raw counts.

------------------------------------------------------------------------

# 17. Full Development Plan

The game is being designed as a complete product. Development should
proceed in production stages, but no stage should be mistaken for the
final product.

## Workstream A --- Game design and narrative

-   Finalise rules and economy.
-   Write all six campaign outlines.
-   Write character biographies and relationship maps.
-   Author major decisions and consequences.
-   Define endings and campaign compatibility.
-   Build the event library.
-   Maintain a narrative continuity bible.

## Workstream B --- Core game systems

-   Campaign state and progression.
-   Day and phase management.
-   Action economy.
-   Cash and inventory.
-   Customer demand.
-   Pricing and supplier systems.
-   Relationship and memory flags.
-   Event eligibility and resolution.
-   Ending evaluation.
-   Save/load.

## Workstream C --- Arcade mechanics

-   Chai Master.
-   Rush Hour.
-   Bhav Taal.
-   Nashta Express.
-   Optional Stock Master.

Each mini-game requires its own difficulty curve, feedback, scoring and
integration with the business simulation.

## Workstream D --- World and art

-   Gulabganj map.
-   Lakshmi Tea Stall environment.
-   Character art and expressions.
-   Location illustrations.
-   Food and object illustrations.
-   Animation and environmental effects.
-   UI components and typography.

## Workstream E --- AI and narrative tools

-   Character context and memory.
-   Bounded dialogue generation.
-   Authored fallbacks.
-   Validation of AI outputs.
-   Narrative state integration.
-   Logging and debugging tools.

## Workstream F --- Quality and enjoyment

-   Playtesting with target players.
-   Economy balancing.
-   Difficulty tuning.
-   Narrative continuity testing.
-   Device and browser testing.
-   Accessibility checks.
-   Performance and save reliability.
-   Replayability testing.

------------------------------------------------------------------------

# 18. Production Sequence

The following is a sensible order of work, not a reduction of the final
scope.

  -----------------------------------------------------------------------
  Stage                   Deliverable             Exit condition
  ----------------------- ----------------------- -----------------------
  1\. Design lock         Complete rules, content No unresolved core-loop
                          architecture and        contradictions
                          campaign outlines       

  2\. Core foundation     Working state engine,   A campaign can run from
                          save system, day loop   start to finish in test
                          and economy             mode

  3\. Full gameplay       Service, exploration,   All core activities
  systems                 decisions and           work together
                          mini-games              

  4\. Narrative           Six campaigns,          Campaigns resolve
  integration             character arcs and      coherently
                          endings                 

  5\. Art and             Final world,            Consistent visual and
  presentation            characters, animations  interaction quality
                          and UI                  

  6\. AI integration      Character dialogue and  AI respects game state
                          contextual variation    and has fallback

  7\. Balance and QA      Complete playtesting    No critical
                          and optimisation        progression, economy or
                                                  save defects

  8\. Release preparation Build, deployment,      Complete playable
                          analytics and           release
                          documentation           
  -----------------------------------------------------------------------

A three-day test scene may be used during development to validate a
mechanic. It is not the product scope or the intended final release.

------------------------------------------------------------------------

# 19. Enjoyability and Playtesting Strategy

A feature-complete game is not necessarily an enjoyable game.
Enjoyability must be measured throughout development.

## 19.1 Five essential playtest questions

1.  Is the player curious about what happens next?
2.  Does the player enjoy operating the stall?
3.  Are decisions difficult for interesting reasons?
4.  Do characters feel memorable and distinct?
5.  Does the player want to replay a different campaign?

## 19.2 Behavioural metrics

  Metric                            What it tests
  --------------------------------- ------------------------------------------
  Day completion                    Is pacing and onboarding understandable?
  Campaign completion               Is the story engaging enough to finish?
  Mini-game repeat rate             Are arcade activities fun?
  Decision distribution             Are choices genuinely competitive?
  Character recall                  Are characters memorable?
  Replay intent and actual replay   Is variation meaningful?
  Dialogue skip rate                Is narrative pacing too slow?
  Consequence comprehension         Does the player understand outcomes?
  Abandonment point                 Where does the game become tedious?

After a campaign, ask players to describe their three most memorable
moments. A healthy experience should produce a mixture of gameplay,
character and decision moments.

## 19.3 Enjoyability gates

Do not expand content merely because a feature is complete.

A feature should pass these checks: - Players understand it without
lengthy explanation. - It creates a meaningful choice or satisfying
action. - It does not add unnecessary waiting. - It is not repetitive
after a few uses. - It connects to the campaign or business state. - It
remains fair across different player skill levels.

------------------------------------------------------------------------

# 20. Risk Register

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  Too much reading                    Concise dialogue and optional
                                      detail

  Repetitive days                     Distinct daily dramatic purpose and
                                      varied activities

  Shallow characters                  Authored motivations, memory and
                                      relationships

  AI inconsistency                    Deterministic state, bounded
                                      generation and fallback

  Economy feels like homework         Simple indicators and contextual
                                      explanations

  Randomness feels unfair             Telegraphing, seeded variation and
                                      recovery

  Feature overload                    Production gates and explicit scope

  Mini-games feel disconnected        Link performance to simulation
                                      outcomes

  Campaigns feel identical            Unique scenario mechanics and
                                      authored conflicts

  UI is crowded                       Three main screens and progressive
                                      disclosure

  Setting feels inauthentic           Coherent regional identity and
                                      careful art direction

  Short campaigns feel shallow        Dense, consequential five-act
                                      structure

  Replayability is superficial        Different strategies, character
                                      states and endings
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 21. Open Decisions for Production

These do not prevent the game design from proceeding, but must be
resolved before implementation choices are final:

1.  Final regional and linguistic identity of Gulabganj.
2.  Whether Aman is related to Raghu Kaka or an old family acquaintance.
3.  Whether Aman can be visually customised.
4.  Exact menu prices and ingredient costs.
5.  Exact number and structure of endings.
6.  Whether characters retain memories across campaigns or each campaign
    is a separate continuity.
7.  AI service and cost strategy.
8.  Technology stack and hosting.
9.  Accessibility and difficulty settings.
10. Commercial model, if publicly released.

Recommended default: each campaign is a self-contained story in a shared
world. Meta-progression unlocks content, but character state resets to
the authored starting conditions of each campaign. This avoids
continuity contradictions while preserving replayability.

------------------------------------------------------------------------

# 22. Locked Product Specification

  -----------------------------------------------------------------------
  Component                           Decision
  ----------------------------------- -----------------------------------
  Game                                Tapri Tales

  Mode                                Single-player

  Genre                               Story-driven strategy arcade

  Setting                             Gulabganj, 2001

  Establishment                       Lakshmi Tea Stall

  Physical form                       Tiny hole-in-the-wall tea corner

  History                             Started as a cart in 1979, later
                                      became a permanent shop

  Protagonist                         Aman, 27

  Original owner                      Raghu Kaka

  Core menu                           Chai, Bun Maska, Butter Toast,
                                      Malai Toast, Khari, Khasta Kachori,
                                      Samosa, eggs and specials

  Campaign format                     Five days

  Campaign duration                   60--90 minutes

  Initial campaign library            Six scenarios

  Narrative                           Central conflict, character arcs
                                      and everyday incidents

  Gameplay                            Business operations, exploration,
                                      decisions and arcade mini-games

  AI                                  Bounded dialogue and narrative
                                      variation

  Core game rules                     Deterministic

  Success profile                     Wealth, Reputation, Loyalty,
                                      Operations and Growth

  Visual style                        Nostalgic hand-painted 2D Indian
                                      storybook

  Interface                           Clean, spacious and custom-designed
  -----------------------------------------------------------------------

# 23. Design North Star

Tapri Tales is not about turning a tiny tea stall into a corporate
empire.

It is about the people who gather around it, the decisions that shape
it, the opportunities that pass through it and the neighbourhood that
changes with it.

Aman may come to Gulabganj thinking he is just looking after an old tea
stall for a few days.

By the end, he may realise that he has become part of something much
bigger.

**One tapri. Five days. A hundred stories.**

*Chai. Nashta. Gupshup.*
