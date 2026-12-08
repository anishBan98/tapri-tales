# TAPRI TALES

## Full Game Plan & Strategy --- Master Design Document v1.0

**Status:** Foundation and strategic design\
**Genre:** Single-player, story-driven strategy arcade / light
management game\
**Setting:** Gulabganj, a fictional Indian small town, 2001\
**Campaign length:** 7--10 in-game days; 8 days is the default\
**Protagonist:** Aman, 27\
**Establishment:** Lakshmi Tea Stall\
**Core promise:** Build a tiny neighbourhood tea corner while becoming
part of the lives, conflicts and changing fortunes of Gulabganj.

------------------------------------------------------------------------

# 1. Executive Summary

Tapri Tales is a replayable, single-player, story-driven strategy arcade
game set in a nostalgic Indian small town. The player takes charge of
Raghu Kaka's existing tea business, Lakshmi Tea Stall, and gradually
makes it their own.

The game combines:

-   A small-business operating simulation.
-   A hand-painted, explorable neighbourhood board.
-   Short arcade mini-games.
-   Meaningful decisions with visible trade-offs.
-   Character relationships and memory.
-   A central campaign storyline with branching character arcs.
-   Short campaigns with different scenarios, ambitions and endings.

The game must not feel like a conventional business simulation or an MBA
case study disguised as a game. Its business mechanics should emerge
naturally from everyday situations: whether to extend credit, how much
stock to buy before a cricket match, whether to help a neighbouring
vendor, how to respond to a new competitor, or whether to accept a large
wedding order.

**Design principle:** The player runs a tea stall, but the real game is
about people, judgement, trade-offs and belonging.

## 1.1 The intended player experience

At the end of a campaign, the player should feel:

1.  I built or changed something meaningful.
2.  I got attached to some of the characters.
3.  My decisions had consequences.
4.  I had to make difficult choices without always knowing the outcome.
5.  The campaign told a coherent story.
6.  I want to play another scenario and make different choices.

## 1.2 Product pillars

  -----------------------------------------------------------------------
  Pillar                  What it means           Design test
  ----------------------- ----------------------- -----------------------
  Story first             A coherent campaign and Can players explain
                          memorable characters    what happened and why
                                                  they cared?

  Gameplay is the engine  Decisions, serving,     Is the game enjoyable
                          negotiating and         even when dialogue is
                          managing are fun in     skipped?
                          themselves              

  Everyday strategy       Business judgement is   Are trade-offs
                          embedded in ordinary    understandable without
                          life                    MBA terminology?

  Living neighbourhood    Characters have lives   Does Gulabganj feel
                          and relationships       alive when Aman is not
                          beyond the player       present?

  Replayability           Scenarios, ambitions    Does a second run
                          and state create        create meaningfully
                          different experiences   different decisions?

  Accessible depth        Easy to understand,     Can a new player learn
                          difficult to master     the basics in the first
                                                  day?
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 2. Strategic Review: What We Should Refine

The concept is promising, but the following design gaps should be
resolved before production.

## 2.1 Avoid feature overload

The current concept includes a town map, many characters, five
resources, five business dimensions, several mini-games, AI dialogue,
campaign cards, character memory and multiple endings.

Building all of this at once would create a long development cycle and
make it difficult to identify what is actually fun.

**Resolution:**

-   Build one complete three-day vertical slice first.
-   Use six core characters, with supporting characters introduced only
    when needed.
-   Launch with two polished mini-games.
-   Use a small number of transparent business variables.
-   Make AI dialogue an enhancement, not a dependency for the game to
    function.

## 2.2 Clarify the core gameplay loop

The game needs a repeatable loop that is fun every day.

**Resolution:**

Each day has four phases:

1.  Subah --- Plan.
2.  Dukaan Khuli --- Operate.
3.  Gulabganj --- Explore and decide.
4.  Dukaan Band --- Settle and reflect.

The player should make a small number of consequential decisions,
operate the stall, complete one or more short activities and see the
results.

## 2.3 Separate campaign story goals from ambition cards

A campaign scenario has a fixed central conflict. An ambition card
defines the player's personal success priority.

These must not contradict each other.

**Resolution:**

-   Scenario = what is happening in Gulabganj.
-   Ambition = what Aman is trying to achieve within that situation.
-   Campaign outcome = how the central conflict resolves.
-   Player performance = how well the player manages the business and
    relationships.

The player may complete the central story without fully achieving their
ambition. This creates nuanced endings rather than a binary win/lose
result.

## 2.4 Define failure and recovery

A player should be allowed to make mistakes, but one poor decision
should not silently make the campaign unwinnable.

**Resolution:**

Use three levels of consequence:

-   Recoverable setback: lost stock, lower cash, delayed order.
-   Serious setback: supplier credit withdrawn, relationship damaged,
    equipment unavailable.
-   Critical crisis: the stall may close unless the player completes a
    recovery challenge or accepts a costly compromise.

Avoid sudden game-over states caused by one random event. If closure is
possible, it must be clearly telegraphed and preventable through
meaningful choices.

## 2.5 Simplify character relationships

Five numerical relationship attributes for every character would be too
much to manage and balance.

**Resolution:**

Use three underlying relationship dimensions:

-   **Trust:** Does the character believe Aman and rely on him?
-   **Warmth:** Does the character enjoy his company and feel personally
    connected?
-   **Respect:** Does the character value his judgement and competence?

Track obligations, promises, secrets and unresolved conflicts as
separate story flags, not as additional meters.

Do not expose all values to the player. Show relationships through
dialogue, actions, expressions and occasional journal summaries.

## 2.6 Make randomness fair

Unexpected events are essential, but random events must not make the
player's planning irrelevant.

**Resolution:**

-   Use a campaign seed so a run is reproducible.
-   Telegraph some events through weather, rumours, notices or customer
    patterns.
-   Keep a pool of possible events, filtered by campaign state.
-   Do not generate impossible combinations.
-   Ensure critical story beats are authored and guaranteed.
-   Use randomness to vary the route, not to decide the entire outcome.

## 2.7 Make AI bounded and reliable

AI should not control money, inventory, scoring, rules or endings.

**Resolution:**

The game engine owns all state changes. AI may generate contextual
dialogue, ambient conversations and variations within authored narrative
boundaries. AI output must be checked against character knowledge,
campaign facts, tone and content constraints.

If AI is unavailable, the game must still work using authored dialogue
variants.

## 2.8 Keep the town culturally coherent

Gulabganj can have a broad Indian small-town identity, but it should not
feel like unrelated regional stereotypes mixed together.

**Resolution:**

Use a fictional North Indian bazaar-town foundation with carefully
chosen regional details. Characters may have different family histories
and cultural influences, but names, speech, food, architecture,
festivals and local institutions should feel like they belong to the
same town.

The setting is inspired by UP-style bazaar life, with room for
individual Bengali and other family backgrounds where relevant. Avoid
treating any community as a caricature.

## 2.9 Design for short sessions

A 7--10 day campaign should not become a long management grind.

**Resolution:**

Target approximately 10--15 minutes per in-game day, with a complete
campaign taking roughly 90--150 minutes depending on interaction depth.
Provide save/resume at the end of each phase or day.

## 2.10 Make MBA relevance implicit

Do not turn the game into a quiz about pricing, segmentation, working
capital or negotiation.

Let players experience those concepts through choices. At the end of a
campaign, offer an optional short reflection on the strategic trade-offs
they made. The game should remain entertaining without the reflection.

------------------------------------------------------------------------

# 3. The Setting: Gulabganj

## 3.1 Town identity

Gulabganj is a fictional Indian tier-two town in 2001. It is large
enough to have a railway station, college, cinema, old bazaar, municipal
office and public gathering ground, but small enough that people know
one another.

It is a town between eras:

-   Traditional shops and family businesses remain important.
-   Younger residents are looking for new opportunities.
-   New shops and competitors are appearing.
-   The municipality is considering redevelopment.
-   People still rely on face-to-face relationships, local reputation
    and word of mouth.

The year 2001 is intentional. It creates a recognisable pre-smartphone
world: landline calls, newspapers, handwritten ledgers, radio, public
notices, letters, local cable television and face-to-face gossip. Avoid
modern digital payment mechanics or smartphone behaviours in the main
setting.

## 3.2 Neighbourhood locations

  -----------------------------------------------------------------------
  Location                Identity                Gameplay purpose
  ----------------------- ----------------------- -----------------------
  Nukkad Chowk            Social centre           Lakshmi Tea Stall,
                                                  regulars, gossip

  Purana Bazaar           Commercial heart        Suppliers, vendors,
                                                  negotiations

  College Gali            Young and energetic     Students, trends,
                                                  events

  Station Road            Fast-moving             Commuters, rushes, bulk
                                                  orders

  Purani Basti            Community-oriented      Families,
                                                  relationships, local
                                                  needs

  Naya Maidan             Event-driven            Cricket, fairs, public
                                                  gatherings
  -----------------------------------------------------------------------

Not all locations are open at the start. They unlock through campaign
progression, story events and relationships.

## 3.3 Daily rhythm

  -----------------------------------------------------------------------
  Time                    Town activity           Gameplay implication
  ----------------------- ----------------------- -----------------------
  6--9 AM                 Newspaper delivery,     Breakfast rush
                          milkmen, morning chai   

  9 AM--12 PM             Shopkeepers,            Regular service
                          office-goers, students  

  12--3 PM                Lunch and quieter       Restock, prepare,
                          streets                 explore

  3--6 PM                 Students, shoppers,     Snack demand
                          snacks                  

  6--9 PM                 Evening rush, cricket   High-volume service
                          discussions             

  After 9 PM              Shutters close, last    Closing and character
                          cups of chai            scenes
  -----------------------------------------------------------------------

Weather, local events, exams, festivals and cricket matches affect
demand.

------------------------------------------------------------------------

# 4. Lakshmi Tea Stall --- The Physical Establishment

## 4.1 The corrected concept

**Lakshmi Tea Stall is a literal hole-in-the-wall tea corner. It is not
a spacious café, a large roadside cart or a modern restaurant.**

Its history:

-   **1979:** Raghu Kaka begins with a small mobile tea cart.
-   **Over the years:** He secures a permanent spot in an old bazaar
    building.
-   **2001:** The business operates from a tiny street-facing recess in
    the building --- a small shop opening with a counter, shelves and a
    narrow preparation space.

The business retains the name **Lakshmi Tea Stall**.

It is named after Raghu Kaka's mother, Lakshmi Devi.

## 4.2 Physical layout

The visual and functional layout should feel constrained and authentic.

1.  **Street-facing opening:** The entire customer-facing shopfront is a
    small opening in an old wall.
2.  **Wooden counter:** Orders, payment and serving.
3.  **Preparation nook:** Stove, kettle, pans and a small working
    surface.
4.  **Wall shelves:** Tea tins, sugar, glasses, jars, biscuits and dry
    ingredients.
5.  **Under-counter storage:** Milk containers, bread, eggs and
    supplies.
6.  **Tiny back area:** Limited storage and basic washing.
7.  **Outside seating:** One or two simple benches or stools, with no
    substantial indoor seating.

The player should feel the physical limitations. Space, heat, storage,
preparation capacity and queue management are meaningful constraints.

## 4.3 Visual identity

-   Old plaster, exposed brick in places and a slightly uneven wall.
-   Weathered wooden counter.
-   Aluminium kettle and steel utensils.
-   Glass chai tumblers.
-   Glass jars and tin containers.
-   Hand-painted signboard.
-   A small menu board.
-   A narrow awning or shade.
-   Two benches or a few stools outside.
-   Warm, lived-in lighting and street details.

The stall should have character, not look dirty or neglected by default.
It is modest, loved and functional, with room for gradual improvement.

## 4.4 Upgrades that respect the footprint

Upgrades should improve a small establishment without turning it into a
café.

  Upgrade                          Gameplay benefit
  -------------------------------- ---------------------------------------
  Better stove                     Faster preparation
  Larger kettle                    More chai per batch
  Better storage tins              Less spoilage
  Improved counter                 More efficient service
  Small samosa warmer              Keeps samosas fresh and warm
  Extra outside bench              More seated customers
  Better awning                    Weather protection
  Improved signboard               Better visibility and footfall
  Additional preparation surface   More food capacity
  Small refrigerator               Better milk and ingredient management

Expansion should be spatially constrained. Later campaigns may unlock an
adjoining space, a second counter or a separate event stall, but the
original identity remains a tiny tea corner.

------------------------------------------------------------------------

# 5. Menu and Food Operations

## 5.1 Core menu

Samosa is a core product, not an optional afterthought.

  Category   Products
  ---------- -------------------------------------------------------
  Chai       Cutting Chai, Kadak Chai, Masala Chai, Adrak Chai
  Bread      Bun Maska, Butter Toast, Malai Toast
  Snacks     Samosa, Khari, Khasta Kachori, Biscuits
  Eggs       Anda Garam, Omelette Pav
  Specials   Seasonal items, combos and campaign-specific products

The menu starts small. Recipes and combos unlock as the business
develops.

## 5.2 Samosa sourcing decision

Samosas introduce a useful strategic choice.

**Starting arrangement:** Lakshmi Tea Stall buys fresh samosas from
Kamla Mausi, a local snack maker/vendor.

This creates a supplier relationship and gives Kamla Mausi a meaningful
role in the character ecosystem.

Later, the player may:

-   Negotiate a wholesale price.
-   Agree to exclusive supply.
-   Buy on credit.
-   Help Kamla Mausi improve production.
-   Source from another vendor.
-   Invest in making samosas in-house.

Making samosas in-house should require equipment, preparation time,
ingredients and additional capacity. It should not automatically be the
best option.

## 5.3 Food attributes

Each product has a small number of understandable properties:

-   Ingredient cost.
-   Selling price.
-   Preparation time.
-   Shelf life or freshness window.
-   Demand profile.
-   Quality potential.

Do not expose unnecessary formulas in the interface.

## 5.4 Inventory and wastage

Track only the ingredients that matter to play:

-   Milk.
-   Tea leaves.
-   Sugar.
-   Ginger and spices.
-   Bread and butter.
-   Eggs.
-   Samosas.
-   Dry snacks.
-   Cooking oil and basic preparation ingredients.

Inventory decisions should create real trade-offs:

-   Buy too much: money is tied up and perishables may spoil.
-   Buy too little: orders are missed.
-   Buy from a trusted supplier: reliability may be better, but price
    may be higher.
-   Buy on credit: cash is preserved, but obligations increase.

------------------------------------------------------------------------

# 6. Protagonist: Aman

## 6.1 Background

Aman is 27 and grew up in Gulabganj. He left for Kolkata after
graduation and worked in a small distribution and operations company. He
was competent but unsure about his longer-term direction.

After losing his job during a company restructuring, he returns home.

Raghu Kaka, an old family acquaintance, offers him a temporary
opportunity to run Lakshmi Tea Stall.

Aman has some exposure to operations and people, but he does not know
how to run a tea stall. He must learn the business and the
neighbourhood.

## 6.2 Personal storyline

-   His father, Prakash, prefers a stable job and worries about
    uncertainty.
-   His mother, Meena, quietly supports him.
-   Raghu Kaka sees potential in him but does not want to impose his own
    ambitions.
-   Aman must decide whether the stall is a temporary stop or something
    worth building.

## 6.3 Personality emergence

Aman's personality is not selected from a menu at the beginning. It
emerges through choices.

Underlying tendencies:

-   Conservative ↔ Adventurous.
-   Transactional ↔ Empathetic.
-   Cautious ↔ Aggressive.
-   Independent ↔ Collaborative.

Use these as narrative tendencies, not rigid classes. They may influence
dialogue, opportunities and character reactions, but should not lock
players out of entire playstyles.

------------------------------------------------------------------------

# 7. Character Universe

Use a small core cast and a wider supporting cast. Do not give every
named person a full branching storyline in the first release.

## 7.1 Core cast

  -----------------------------------------------------------------------
  Character               Role                    Central tension
  ----------------------- ----------------------- -----------------------
  Raghu Kaka              Original owner          Holding on versus
                                                  letting go

  Sushila Kaki            Helps run the           Security versus taking
                          establishment           risks

  Bunty                   College student         Cricket dream versus
                                                  family expectations

  Gudiya                  Aspiring entrepreneur   Independence versus
                                                  social expectations

  Mishra Dada             Retired teacher         Nostalgia versus
                                                  changing times

  Gupta Ji                Kirana supplier         Tradition versus
                                                  modernisation

  Kamla Mausi             Snack vendor and samosa Cooperation versus
                          supplier                competition

  Chhotu Lal              Rival tea seller        Ambition versus
                                                  reputation

  Salim Bhai              Auto driver and regular Financial stability and
                                                  independence
  -----------------------------------------------------------------------

## 7.2 Supporting cast

-   Tiwari Ji --- municipal clerk.
-   Ananya Madam --- schoolteacher.
-   Pappu Mechanic --- local mechanic.
-   Postman Chacha --- bearer of news and old connections.
-   Chintu --- newspaper delivery boy.
-   Prakash and Meena --- Aman's parents.
-   Verma Ji --- influential local business or political intermediary.

## 7.3 Relationship model

Use three underlying relationship dimensions:

  Dimension   Meaning
  ----------- -----------------------------------------------------------
  Trust       Does the character believe Aman and rely on him?
  Warmth      Does the character feel personally connected?
  Respect     Does the character value Aman's judgement and competence?

Track promises, debts, favours, secrets and unresolved conflicts as
separate story flags.

Do not show every number to the player. Convey relationship state
through dialogue, behaviour, availability and story outcomes.

## 7.4 Characters have lives beyond Aman

Characters should interact with one another. Examples:

-   Raghu Kaka and Mishra Dada have been friends for decades.
-   Gupta Ji and Kamla Mausi compete for customers but may cooperate.
-   Bunty and Gudiya are friends with different ambitions.
-   Salim Bhai and Chhotu Lal have an unresolved disagreement.
-   Sushila Kaki and Ananya Madam are involved in a local community
    initiative.
-   Tiwari Ji owes Raghu Kaka a favour.

These relationships create secondary stories and make the neighbourhood
feel alive.

------------------------------------------------------------------------

# 8. Campaign Structure

## 8.1 Campaign length

-   Minimum: 7 in-game days.
-   Default: 8 in-game days.
-   Maximum: 10 in-game days.

Target 10--15 minutes per day. A full campaign should usually take
approximately 90--150 minutes, depending on player pace and interaction
depth.

Save/resume should be available at sensible checkpoints.

## 8.2 Default eight-day structure

  Day                       Narrative function
  ------------------------- ---------------------------------------------
  1 --- The Beginning       Introduction, stall tutorial, first dilemma
  2 --- The Neighbourhood   Meet characters, discover local dynamics
  3 --- First Test          Business or operational challenge
  4 --- Complications       Main storyline develops
  5 --- Turning Point       Important branch decision
  6 --- Consequences        Earlier choices become visible
  7 --- Final Preparation   Allocate resources and build alliances
  8 --- Resolution          Final event, outcome and epilogue

The structure is a template, not a rigid formula. Seven-day and ten-day
campaigns may alter pacing.

## 8.3 Campaign composition

Each campaign contains:

1.  A central scenario.
2.  A primary campaign conflict.
3.  A starting business state.
4.  A personal ambition card.
5.  A small set of featured characters.
6.  Two or three secondary character arcs.
7.  A pool of eligible everyday events.
8.  A final challenge.
9.  Authored ending variations.

## 8.4 Scenario and ambition distinction

-   **Scenario:** What is happening in Gulabganj?
-   **Ambition:** What does Aman personally want to achieve?
-   **Campaign outcome:** How does the central conflict resolve?
-   **Performance:** How well did the player manage the business and
    relationships?

The ambition should be compatible with the scenario. The campaign should
not randomly assign objectives that make no narrative sense.

------------------------------------------------------------------------

# 9. Initial Campaign Library

## Scenario 1 --- The Bazaar Is Changing

**Premise:** The municipality announces redevelopment of Purana Bazaar.
Lakshmi Tea Stall and neighbouring shops may be relocated.

**Central dilemma:** Fight to preserve the old bazaar, negotiate for a
better arrangement, or embrace the opportunity to modernise.

**Featured characters:** Raghu Kaka, Gupta Ji, Mishra Dada, Kamla Mausi,
Tiwari Ji, Chhotu Lal and Verma Ji.

**Gameplay:** Investigate, negotiate, build alliances, manage stock
uncertainty and prepare for a public meeting.

**Possible outcomes:**

-   The old bazaar is preserved.
-   Businesses secure favourable relocation terms.
-   Lakshmi Tea Stall relocates and prospers.
-   Aman builds a new establishment but loses some old relationships.
-   The effort fails financially or politically despite good intentions.

## Scenario 2 --- Sunday Ka Final

**Premise:** Bunty's cricket team reaches the Gulabganj Cricket Cup
final. He asks Aman to sponsor the team.

**Central dilemma:** Support the community and potentially benefit from
the event, or protect money needed for essential repairs.

**Gameplay:** Sponsorship, event catering, bulk purchasing, temporary
staffing, queue management and unexpected demand.

**Possible outcomes:** The team wins; the team loses but the community
bond strengthens; the player profits from event operations; or
overinvestment creates financial pressure.

## Scenario 3 --- Shaadi Ka Season

**Premise:** A family offers Lakshmi Tea Stall a large wedding catering
order.

**Central dilemma:** Accept a lucrative but operationally risky order or
protect regular service and avoid overextension.

**Gameplay:** Contract negotiation, bulk inventory, staffing,
last-minute changes, supplier reliability and service quality.

**Possible outcomes:** Successful catering, reputational damage, a
long-term catering relationship or a payment dispute.

## Scenario 4 --- Chhotu Lal Ka Challenge

**Premise:** Chhotu Lal opens a competing tea stall with better
equipment and aggressive pricing.

**Central dilemma:** Compete on price, differentiate, improve service,
build loyalty or collaborate.

**Gameplay:** Customer preference discovery, pricing, menu development,
service improvements and supplier negotiations.

**Possible outcomes:** Lakshmi Tea Stall becomes the favourite; both
stalls find different segments; the rivals collaborate; or a price war
harms both.

## Scenario 5 --- Gudiya Ka Sapna

**Premise:** Gudiya wants to start a small printing and design business
but lacks money and customers.

**Central dilemma:** Support her, protect the tea stall's investment
needs or create a partnership.

**Gameplay:** Small investment decisions, customer introductions,
promotion, partnership negotiation and financial trade-offs.

**Possible outcomes:** Gudiya starts independently, becomes a partner,
the partnership fails but the friendship survives, or Aman overcommits.

## Scenario 6 --- Baarish Aur Bawaal

**Premise:** Heavy monsoon rain disrupts deliveries and floods parts of
the town. The tea stall becomes a refuge.

**Central dilemma:** Prioritise business survival, community support or
a balance of both.

**Gameplay:** Protect inventory, manage power disruption, arrange
emergency supplies, create a monsoon menu and help stranded residents.

**Possible outcomes:** The stall becomes a community symbol; the player
protects finances but loses goodwill; a new relationship forms; or the
business suffers losses but gains loyalty.

------------------------------------------------------------------------

# 10. Core Gameplay Loop

Each day has four phases.

## 10.1 Subah --- Plan

The player:

-   Reviews cash and stock.
-   Checks expected weather and local events.
-   Purchases supplies.
-   Selects menu and specials.
-   Sets prices within reasonable limits.
-   Chooses one operational priority.

## 10.2 Dukaan Khuli --- Operate

The player:

-   Serves customers.
-   Prepares chai and food.
-   Handles queues.
-   Prioritises orders.
-   Plays short arcade challenges.
-   Responds to customer requests.

## 10.3 Gulabganj --- Explore and decide

The player:

-   Visits a location.
-   Meets a character.
-   Negotiates with a supplier.
-   Investigates a rumour.
-   Improves the stall.
-   Completes a campaign objective.

## 10.4 Dukaan Band --- Settle and reflect

The game:

-   Calculates revenue and costs.
-   Updates inventory.
-   Applies wastage.
-   Updates relationships and story flags.
-   Shows important consequences.
-   Introduces tomorrow's developments.

Not every day needs equal time in every phase. Major story events can
replace or compress normal activities.

------------------------------------------------------------------------

# 11. Action Economy

The player receives a limited number of major actions each day.

**Recommended starting rule:**

-   Three major neighbourhood/business actions per day.
-   One free minor interaction.
-   Business service is a separate activity phase.
-   Some campaign events grant bonus actions.
-   Emergencies may consume an action, but the player must receive a
    clear warning.

Example actions:

  Action        Example
  ------------- ------------------------------------------
  Visit         Meet Gupta Ji
  Negotiate     Secure better supply terms
  Investigate   Find out what is happening in the bazaar
  Improve       Repair the stove
  Collaborate   Work with Gudiya
  Promote       Advertise a special menu
  Explore       Visit a new location

The player should not be able to do everything. Opportunity cost is a
central strategic mechanic.

------------------------------------------------------------------------

# 12. Resource and Business Simulation

## 12.1 Core resources

  Resource        Purpose
  --------------- --------------------------------------------------
  Cash            Purchases, wages, repairs and survival
  Inventory       Ingredients and products
  Time            Actions and service capacity
  Reputation      Public perception and word of mouth
  Relationships   Access to information, support and opportunities

Energy may be introduced later if the game needs a fatigue mechanic. Do
not add it to the first prototype.

## 12.2 Business dimensions

The end-of-campaign profile uses five dimensions:

1.  Wealth.
2.  Reputation.
3.  Loyalty.
4.  Operations.
5.  Growth.

These are summary dimensions, not five extra resources. The underlying
simulation should use clear variables and derive these scores from them.

## 12.3 Pricing

Customers respond differently to price:

-   Students are relatively price-sensitive.
-   Office-goers may value speed.
-   Regulars may tolerate small increases.
-   Some customers value quality and consistency.

Frequent price increases can damage trust. Price cuts may increase
demand but reduce margin.

Avoid showing complex elasticity formulas. Show a simple expected demand
indicator and explain the main trade-off.

## 12.4 Demand

Demand is influenced by:

-   Time of day.
-   Weather.
-   Local events.
-   Customer preferences.
-   Price.
-   Reputation.
-   Product quality.
-   Competitor activity.

The demand model should be deterministic for a given state and campaign
seed, with controlled variation.

## 12.5 Inventory and freshness

Track ingredient consumption, replenishment, freshness and wastage.
Samosas and other prepared snacks have a freshness window. Unsold food
may lose quality or become waste.

The player should receive useful warnings before a major shortage or
spoilage event.

## 12.6 Supplier relationships

Suppliers may differ in:

-   Price.
-   Reliability.
-   Quality.
-   Minimum order.
-   Credit terms.
-   Relationship with Aman.

A cheaper supplier may be less reliable. A trusted supplier may extend
credit. A local partnership may create a storyline opportunity.

------------------------------------------------------------------------

# 13. Customer and Service Gameplay

Customers are individual people with preferences and behaviours.

  Customer       Preference                      Behaviour
  -------------- ------------------------------- -----------------------------
  Mishra Dada    Kadak chai                      Patient, values consistency
  Bunty          Affordable chai and bun maska   Price-sensitive
  Ananya Madam   Quick service                   Values reliability
  Salim Bhai     Strong masala chai              Loyal regular
  Gupta Ji       Cutting chai                    Notices quality and price

Customers appear according to time, location, campaign state and demand.

The player decides:

-   What to prepare.
-   Which order to prioritise.
-   Whether to accept a special request.
-   Whether to offer credit.
-   Whether to promote a combo.
-   How to use limited preparation capacity.

Do not turn every customer into a long dialogue scene. Most interactions
should be quick, with occasional memorable conversations.

------------------------------------------------------------------------

# 14. Arcade Mini-Games

Mini-games should be short, satisfying and connected to the simulation.

  -----------------------------------------------------------------------
  Mini-game               Gameplay                Simulation effect
  ----------------------- ----------------------- -----------------------
  Chai Master             Pour chai accurately,   Quality, wastage and
                          manage quantity and     service result
                          avoid spills            

  Nashta Express          Prepare food orders in  Food quality and
                          the right sequence      preparation speed

  Bhav Taal               Negotiate with a        Price, terms or
                          supplier or vendor      relationship

  Rush Hour               Prioritise customers    Throughput and customer
                          and manage a queue      satisfaction

  Stock Master            Arrange supplies and    Wastage and stock
                          predict demand          efficiency
  -----------------------------------------------------------------------

Target 30--90 seconds per mini-game.

Launch with **Chai Master** and **Rush Hour**. Add the others only after
the core loop is validated.

Mini-games should reward skill but must not make the narrative
unwinnable. Provide a simple assisted mode or reduced-pressure option
where appropriate.

------------------------------------------------------------------------

# 15. Decision and Consequence System

Every major decision follows four steps:

1.  Situation.
2.  Choices.
3.  Potential hits and misses.
4.  Outcome and explanation.

The interface should communicate trade-offs in concise language. Do not
show numerical probabilities or label an option as optimal.

Example:

**Bunty needs ₹500 for college fees.**

-   Give him the money: builds trust, reduces cash and creates repayment
    uncertainty.
-   Refuse politely: protects cash but may damage the relationship.
-   Offer part-time work: creates staffing support but requires training
    and scheduling.

All choices should be plausible. Avoid moralising or punishing kindness
automatically.

## 15.1 Consequence timing

  Level         Example                           Time horizon
  ------------- --------------------------------- ---------------------
  Immediate     Cash decreases                    Same day
  Medium-term   Customer loyalty changes          1--4 days
  Long-term     Character arc or ending changes   Campaign resolution

## 15.2 Consequence visibility

At the end of a meaningful interaction, explain what changed and why.

Do not reveal every hidden variable. Let the player infer some
consequences through character behaviour and later events.

## 15.3 Promise and obligation tracking

If Aman makes a promise, the game must record it. Promises should be
visible in the diary and either fulfilled, renegotiated or broken.
Broken promises can affect trust.

This prevents narrative inconsistency and creates meaningful continuity.

------------------------------------------------------------------------

# 16. Storytelling and AI Architecture

Use a hybrid narrative system.

## 16.1 Three storytelling layers

**Layer 1 --- Authored main storyline**

The campaign's major plot, key scenes, turning points, critical choices
and endings are written and structured in advance.

**Layer 2 --- Dynamic character storylines**

Character dialogue and interactions adapt to their goals, memories,
relationships and current circumstances.

**Layer 3 --- Procedural everyday incidents**

Small customer interactions, ambient conversations and local events vary
between runs.

## 16.2 AI responsibilities

AI may:

-   Generate dialogue variants within a character's voice.
-   Refer to remembered events.
-   Produce contextual ambient conversations.
-   Vary non-critical everyday incidents.
-   Adapt the phrasing of a scene to the player's history.

## 16.3 Deterministic game-engine responsibilities

The game engine must own:

-   Cash and inventory.
-   Demand calculations.
-   Action-point consumption.
-   Relationship variables.
-   Event eligibility.
-   Scoring.
-   Win/loss conditions.
-   Campaign progression.
-   Ending selection.

AI must never invent or directly modify these values.

## 16.4 AI memory

Store significant memories, not every line of dialogue.

Example --- Bunty:

-   Aman helped with college fees.
-   Aman declined an earlier sponsorship request.
-   Bunty introduced three new customers.
-   Bunty promised to repay the loan.
-   Bunty is preparing for the cricket final.

Dialogue should reflect the character's knowledge and not reveal
information they have not learned.

## 16.5 AI fallback

Every essential interaction must have authored fallback dialogue. The
campaign must remain playable if the AI service is unavailable or slow.

Use bounded generation, structured outputs, validation and moderation.
Do not let AI create new characters, financial rules or irreversible
plot facts without an authored system approving them.

------------------------------------------------------------------------

# 17. Ambition Cards and Dynamic Objectives

## 17.1 Ambition cards

Every campaign begins with one primary ambition card.

Examples:

  Card                          Primary focus
  ----------------------------- -----------------------------------
  The Neighbourhood Favourite   Loyalty and reputation
  Paisa Hi Paisa                Financial strength
  The Master Chaiwala           Quality and operations
  The Expansionist              Growth
  The People's Champion         Community impact
  The Comeback                  Turn around a struggling business
  The Social Adda               Become a neighbourhood hub

## 17.2 Secondary objectives

At most two secondary objectives should be active at once.

Examples:

-   Earn ₹1,000 over the next two days.
-   Keep Bunty's trust.
-   Complete the wedding order.
-   Avoid taking new credit.
-   Introduce one new menu item.
-   Help Gudiya find her first customer.

Objectives should arise naturally from the story.

## 17.3 Compatibility rules

The scenario and ambition must be checked for narrative compatibility.
Some ambitions may be unavailable in certain scenarios or may require a
scenario-specific variation.

------------------------------------------------------------------------

# 18. Campaign Outcomes and Failure Design

There are two distinct outcomes:

1.  Resolution of the central storyline.
2.  Achievement of the player's ambition.

These should be evaluated separately.

A player may help resolve the bazaar conflict but fail to build the most
popular tea stall. Another player may build a profitable business while
losing important relationships.

## 18.1 Outcome tiers

-   **Thriving:** Strong business and strong story outcome.
-   **Resilient:** The player survives and achieves meaningful progress.
-   **Bittersweet:** A major goal is achieved at a significant cost.
-   **Missed opportunity:** The player leaves important goals
    unresolved.
-   **Recovery:** The business suffers a serious setback but the player
    finds a new path.

## 18.2 Avoid unfair failure

-   Give warnings before critical shortages or closure risks.
-   Provide at least one recovery route.
-   Do not let one random event destroy a campaign.
-   Allow the player to make a costly compromise rather than ending the
    game immediately.
-   Make the consequences of earlier decisions understandable.

------------------------------------------------------------------------

# 19. Example Campaign: The Bazaar Is Changing

**Duration:** 8 days\
**Difficulty:** Normal\
**Starting ambition:** The Neighbourhood Favourite

## Starting state

  Variable                                  Starting value
  -------------------- -----------------------------------
  Cash                                              ₹2,000
  Inventory                                 35 stock units
  Reputation                                        45/100
  Business condition                    Modest, functional
  Stall                              Small and established
  Key constraint         Limited space and working capital

The exact values must be balanced through playtesting. They are
prototype values, not final economy tuning.

## Day-by-day outline

  -----------------------------------------------------------------------
  Day                     Story                   Gameplay
  ----------------------- ----------------------- -----------------------
  1                       Aman returns and meets  Learn stall operations
                          Raghu Kaka              

  2                       Redevelopment notice    Explore and gather
                          arrives                 information

  3                       Gupta Ji raises         Negotiate and manage
                          supplier concerns       stock

  4                       Chhotu Lal attracts     Pricing and
                          customers               differentiation

  5                       Shopkeepers organise a  Alliances and decisions
                          meeting                 

  6                       A setback complicates   Crisis management
                          the bazaar situation    

  7                       Prepare for the public  Resource allocation
                          meeting                 

  8                       Redevelopment decision  Final challenge and
                          and resolution          ending
  -----------------------------------------------------------------------

## Key design requirement

The campaign must have a coherent authored central plot. Everyday events
may vary, but critical information, the turning point and the final
resolution must remain logically connected.

Possible endings:

-   The old bazaar is preserved.
-   Businesses negotiate favourable relocation.
-   Lakshmi Tea Stall relocates and prospers.
-   Aman builds a new establishment but loses old relationships.
-   The campaign ends with an unresolved or financially difficult
    outcome.

------------------------------------------------------------------------

# 20. End-of-Campaign Report

The report should tell the player what kind of business and
neighbourhood presence they created.

Include:

-   Final cash and financial performance.
-   Five-dimensional spider chart.
-   Reputation and loyalty.
-   Operational performance.
-   Important decisions.
-   Character outcomes.
-   Promises kept and broken.
-   Story ending.
-   A short narrative epilogue.

Do not reduce the entire campaign to a single score.

Example epilogue:

"Years later, people still remember the days when the bazaar was almost
demolished. Lakshmi Tea Stall became the place where the shopkeepers
organised themselves. Raghu Kaka still sits on the old wooden bench
every morning. And Bunty? Well, he still owes you ₹500."

------------------------------------------------------------------------

# 21. Meta-Progression: Gulabganj Ki Yaadein

Between campaigns, players unlock:

-   New campaign scenarios.
-   Additional ambition cards.
-   Recipes and menu specials.
-   Character backstories.
-   Alternative starting conditions.
-   New neighbourhood locations.
-   Arcade challenges.
-   Cosmetic stall customisations.

Avoid grinding and pay-to-win mechanics. Unlocks should reward
exploration, varied playstyles and meaningful decisions.

The player should not need to repeat the same campaign many times just
to access basic content.

------------------------------------------------------------------------

# 22. UI and Visual Design

## 22.1 Visual direction

-   Hand-painted 2D storybook illustration.
-   Indian small-town setting.
-   Warm, earthy palette: ochre, terracotta, faded green, cream and
    muted blue.
-   Distinct character silhouettes, faces, clothing and body language.
-   Custom old-school ethnic-inspired English lettering for titles and
    signboards.
-   Clean, highly readable functional typography for dialogue, numbers
    and controls.

Avoid making every character look alike. Vary age, body shape, posture,
hairstyle, clothing, facial structure and expressions.

## 22.2 Three primary screens

**A. Tapri screen**

-   Central illustration of Lakshmi Tea Stall.
-   Customers and orders.
-   Cash and stock.
-   Context-sensitive interactions.
-   Minimal navigation.

**B. Gulabganj screen**

-   Illustrated town map.
-   Available locations.
-   Character activity indicators.
-   Events and opportunities.
-   Action availability.

**C. Diary screen**

-   Campaign objective.
-   Character relationships.
-   Important memories.
-   Active storylines.
-   Ambition card.
-   Previous decisions and promises.

The diary should feel like a personal notebook, not a corporate
dashboard.

## 22.3 UI rules

-   Keep screens spacious.
-   Show only information relevant to the current phase.
-   Use progressive disclosure for complex details.
-   Use concise dialogue and short decision descriptions.
-   Keep buttons and controls consistent.
-   Make the game usable on mobile and desktop.
-   Avoid placing the map, inventory, relationship meters, objectives
    and dialogue all on one screen.

------------------------------------------------------------------------

# 23. Core Game Rules and Balancing Principles

These rules should guide future design and playtesting.

1.  No decision should have an obviously dominant answer in every
    context.
2.  Every major decision must have at least one meaningful trade-off.
3.  Randomness must not erase the value of planning.
4.  The player must understand why a consequence occurred.
5.  No essential story outcome should depend on AI improvisation.
6.  Character behaviour must be consistent with their memories and
    motivations.
7.  Mini-games should reward skill without making the campaign
    unwinnable.
8.  The business must remain physically small and spatially constrained.
9.  Campaign scenarios must feel mechanically and narratively distinct.
10. The player must be able to recover from mistakes.
11. Do not add a new resource or meter unless it creates a genuinely new
    decision.
12. Story scenes should be concise and should not interrupt the gameplay
    rhythm unnecessarily.

------------------------------------------------------------------------

# 24. Development Roadmap

## Phase 1 --- Vertical Slice

**Goal:** Prove that the core experience is fun.

Build:

-   Lakshmi Tea Stall.
-   Nukkad Chowk.
-   Aman, Raghu Kaka, Sushila Kaki, Bunty, Gudiya and Gupta Ji.
-   Three in-game days.
-   One ambition card.
-   One central storyline.
-   Basic cash and inventory.
-   Customer service.
-   Samosa sourcing from Kamla Mausi as a simple supplier interaction.
-   Chai Master and Rush Hour.
-   A few consequential decisions.
-   One short ending.

Success criteria:

-   Players understand the game without lengthy instructions.
-   Players enjoy serving and operating the stall.
-   Players remember at least two characters.
-   Players can describe a decision that had a meaningful consequence.
-   Players want to replay or continue.

## Phase 2 --- Narrative Engine

Build:

-   Character memory.
-   Relationship variables.
-   Promise and obligation tracking.
-   Branching character arcs.
-   Everyday incident system.
-   Multiple endings.
-   AI dialogue layer with authored fallback.

## Phase 3 --- Campaign Engine

Build:

-   7--10 day campaigns.
-   Six initial scenarios.
-   Ambition cards.
-   Dynamic objectives.
-   Additional locations.
-   Expanded character cast.
-   Campaign compatibility and event rules.

## Phase 4 --- Complete Game

Build:

-   Remaining mini-games.
-   Expanded menu and business systems.
-   More character arcs.
-   Meta-progression.
-   Additional endings.
-   Difficulty settings.
-   Replayability and balance improvements.

------------------------------------------------------------------------

# 25. Playtesting and Success Metrics

Do not judge the game only by whether players say the concept is
interesting. Test actual behaviour.

  -----------------------------------------------------------------------
  Metric                              What it tells us
  ----------------------------------- -----------------------------------
  Day 1 completion                    Is onboarding understandable?

  Campaign completion                 Is the pacing manageable?

  Session duration                    Is the game engaging without
                                      dragging?

  Mini-game replay rate               Are arcade mechanics fun?

  Decision distribution               Are choices genuinely competitive?

  Character recall                    Are characters memorable?

  Replay intent                       Does the player want another
                                      campaign?

  Consequence comprehension           Does the player understand why
                                      outcomes happened?

  Abandonment point                   Where does the experience become
                                      tedious?
  -----------------------------------------------------------------------

Conduct playtests with people who are not part of the development team.
Observe where they hesitate, skip dialogue, misunderstand the economy or
fail to notice consequences.

A particularly important test: after finishing a campaign, ask players
to describe their three most memorable moments. If all three are
financial decisions and none involve characters, the narrative may be
underperforming. If all three are conversations and none involve
gameplay, the mechanics may be underperforming.

------------------------------------------------------------------------

# 26. Risks and Mitigations

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  Too much reading                    Short dialogue, concise choices,
                                      optional detail

  Repetitive daily loop               Scenario-specific mechanics and
                                      varied daily rhythms

  Characters feel shallow             Authored motivations, relationships
                                      and memory

  AI inconsistency                    Deterministic state, bounded
                                      generation and fallback dialogue

  Economy feels like homework         Simple visible indicators and
                                      contextual explanations

  Random events feel unfair           Telegraphing, seeded variation and
                                      recovery options

  Too many systems                    Vertical slice and feature gates

  Mini-games feel disconnected        Tie performance to business
                                      outcomes

  Campaigns feel identical            Different central conflicts and
                                      unique scenario mechanics

  UI becomes crowded                  Three main screens and progressive
                                      disclosure

  Regional identity feels artificial  Consistent setting research and
                                      character-specific authenticity
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 27. Open Decisions Before Full Production

The following are intentionally not treated as final decisions yet.

1.  Exact town geography and regional linguistic identity.
2.  Whether Aman is related to Raghu Kaka or simply an old family
    acquaintance.
3.  Whether the player can rename Aman or customise his appearance.
4.  Exact financial model and price points for each menu item.
5.  Final number of campaign endings.
6.  Whether campaigns share persistent character history or reset to a
    common timeline.
7.  Whether the AI dialogue system runs on a live service or uses mostly
    authored dialogue with selective AI variation.
8.  Final platform and technology stack.
9.  Accessibility options and mini-game difficulty.
10. Commercial model, if the game is to be publicly released.

These decisions should be made after the vertical slice reveals what is
actually needed.

------------------------------------------------------------------------

# 28. Locked Foundation and Design North Star

## Locked foundation

-   Game name: **Tapri Tales**
-   Establishment: **Lakshmi Tea Stall**
-   Physical form: A tiny hole-in-the-wall tea corner in an old bazaar
    building.
-   History: Started as Raghu Kaka's mobile tea cart in 1979; became a
    permanent shopfront.
-   Era: 2001.
-   Town: Gulabganj.
-   Protagonist: Aman, 27.
-   Original owner: Raghu Kaka.
-   Core product range: Chai, Bun Maska, Butter Toast, Malai Toast,
    Khari, Khasta Kachori, Eggs and **Samosa**.
-   Campaign duration: 7--10 days.
-   Default campaign: 8 days.
-   Game mode: Single-player.
-   Storytelling: Central plot, character arcs and everyday incidents.
-   Gameplay: Business operations, strategy, decisions, exploration and
    arcade mini-games.
-   AI: Contextual dialogue and narrative variation, never control of
    core rules.
-   Success profile: Wealth, Reputation, Loyalty, Operations and Growth.
-   Visual style: Nostalgic hand-painted 2D Indian storybook.
-   Interface: Clean, spacious and custom-designed.

## Design north star

Tapri Tales is not about turning a tiny tea stall into a corporate
empire.

It is about the people who gather around it, the decisions that shape
it, the opportunities that pass through it and the neighbourhood that
changes with it.

Aman may come to Gulabganj thinking he is just looking after an old tea
stall for a few days.

By the end, he may realise that he has become part of something much
bigger.

**One tapri. One town. A hundred stories.**

*Chai. Nashta. Gupshup.*
