# General IT repository
In this repository we have general documents, intended to keep an overview of the current requirements, development efforts, agreements made etc. Always refer to the individual repo's for the actual status of the development and to add new issues. 

@TODO Kenny: split up page in different pages

## Architecture


## Standards
In the applications we use several standards that will allow the various modules/applications to communicate with each other and re-use the data. Refer to the individual pages for more details and implementation support. 

### Missions XML
An XML standard has be defined to describe the missions and how the score are calculated. This allows application to be re-used and provides easier translation and adoption by partners. Here is an [example](https://github.com/FirstLegoLeague/fllscoring/blob/master/challenges/xml/2014.xml)

See this [presentation](https://docs.google.com/presentation/d/1uaGeFfcROSPFJCnqesIIclyS28p2wU4ghPNfw_WBBB4/pub?start=false&loop=false&delayms=3000) for a high level overview. Details can be found at the [FLL scoring application](https://github.com/FirstLegoLeague/fllscoring/wiki/Field-Description) wiki.

### Teams
We are currently working on a definition of the teams and their data so that it can be shared by multiple applications. This also includes the definition of a protocol to exchange data. 

## Current projects
These are the actual development projects of the individual applications. Click on the link to go to the specific repository of the project and find more details.

| Name | Type | Description | Status | Lead | Last update |
|------|------|-------|--------|------|-------------|
| [Scoring](https://github.com/FirstLegoLeague/fllscoring) | Core | Scoring system for robot game and team administration | Released | Rikkert | 13 days ago |
| [Judging](https://github.com/FirstLegoLeague/flljudging) | Core | Judging application for Rubrics and nominations | Development | Kenny | 1 month ago |
| [(Twitter admin](https://github.com/FirstLegoLeague/twitter-admin) | Display | Administrator interface for Twitter video-overlay | Released | Martin | 1 year ago |
| [Clock](https://github.com/FirstLegoLeague/clock)| Core | Application for networked clocks run from browser with minimal delay | Released | Rikkert | 1 year ago |
| [Scoring data](https://github.com/FirstLegoLeague/Scoring-Data) | Development | Anonymous scoring sheets of past FLL events for testing | Released | Kenny | 3 months ago |
| [MQ Protocol](https://github.com/FirstLegoLeague/mq-protocols) | Backend | Protocol definition and implementation for exchanging data between applications | Beta | Rikkert | 3 months ago |
| [Challenge validator](https://github.com/FirstLegoLeague/ChallengeValidator) | Development | Tool to test the validity of XML defined scoring files | Beta | Rob | 2 months ago |
| [CasparHTML](https://github.com/FirstLegoLeague/casparHtmlProducer)| Display | Tool to feed graphical FLL data to video-mixers | Jeroen | 1 month ago |
| [GraphicsPack](https://github.com/FirstLegoLeague/graphicsPack)| Development | Various elements to create consitent look across frontend applications | Rikkert | Beta | 1 month ago |
| [Displaysystem](https://github.com/FirstLegoLeague/displaySystem)| Display | Simple display for project of FLL related data | Rikkert | Beta | 2 days ago |
| [Team app](https://github.com/FirstLegoLeague/Team-app) | Frontend | Application to run on mobile devices to inform teams | Felix | Alpha | 3 weeks ago |


* **Core**  Required to run a tournament
* **Frontend**  Application for direct interaction with teams and audience 
* **Backend**  Applications run in the background to facilitate application connections
* **Display**  Application aimed at video/display output
* **Development**  Tools to support developpers