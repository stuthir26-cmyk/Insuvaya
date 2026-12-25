# Insuvaya

Safe needle returns for every age.

Insuvaya helps people who inject insulin at home, especially those over 60, return used needles safely through a pharmacy. It works in English and Kannada.

## The problem

India has about 6 million [insulin users](https://www.biospectrumindia.com/features/18/28731/india-2030-who-supplies-the-next-10-million.html). In a [Delhi study](https://pmc.ncbi.nlm.nih.gov/articles/PMC5477451/), 84% of people put used needles in the household bin, where waste workers and family members can get pricked.

## How it works

1. The pharmacy gives the user a puncture-proof box with a QR code.
2. Scanning the code opens the app in the phone browser, with no password.
3. The app reminds the user when the box is about three-quarters full.
4. The user returns the closed box to a nearby pharmacy and gets a discount.
5. An authorised biomedical waste company collects the boxes.

## Planned features

- English and Kannada on every screen
- Home screen with four large buttons
- QR scan to link a box
- Return reminders with voice alerts
- Nearby return shops, with Call and Directions
- Read-aloud button on every screen
- Fixed help steps for a needle prick
- Gemini chatbot for needle disposal and app help only
- Reminders for one family member, if the user agrees
- Pharmacy screen and box tracking

See the [product requirements](PRODUCT_REQUIREMENTS.md) for the details.

## Tech stack

| Part | Technology |
|---|---|
| App | React web app |
| Server | FastAPI |
| Database | PostgreSQL |
| Chatbot | Gemini API |
| Voice | Kannada and English text-to-speech, service to be chosen |

## Work division

### Who owns what

| Person | Owns | By 2 January | App build (9 to 23 January) |
|---|---|---|---|
| **Stuthi** | Repo, merging, pitch | Set up the repo, market and "who pays" slides, build the deck, submit | Pharmacy screen, merging, final testing |
| **Nimit** | Backend and chatbot | Tech stack and chatbot slides, simple Gemini demo | Server, database, QR scan, Gemini chatbot |
| **Siri** | Patient screens, Kannada and survey | Google Form, hospital message, improve the app screens, get the Kannada checked | Home, language switch, needle prick help, user testing |
| **Satya** | Voice alerts and reminders | Voice alert demo in English and Kannada, voice slide | Reminder engine, voice alerts, read aloud, return shops, box trail |

### Task checklist

#### Stuthi
- [ ] Create the repo and add everyone as collaborators
- [ ] Protect the `main` branch, if the GitHub plan allows it
- [ ] Interview a family member who gives injections
- [ ] Market and "who pays" slides
- [ ] Build and submit the pitch deck
- [ ] Pharmacy screen: scan box, mark received, give discount code
- [ ] Merge all branches and run the final test

#### Nimit
- [ ] Interview a younger person who injects
- [ ] Tech stack and chatbot slides
- [ ] FastAPI server and PostgreSQL database
- [ ] Link the box QR code to the phone
- [ ] Write the checked answer list for the chatbot
- [ ] Gemini chatbot in English and Kannada, for needle disposal and app help only

#### Siri
- [ ] Interview an insulin user over 60
- [ ] Publish the Google Form and share it
- [ ] Send the hospital permission message
- [ ] Count the survey answers
- [ ] Get a Kannada speaker to check all wording
- [ ] Home screen with four big buttons
- [ ] English and Kannada switch on every screen
- [ ] Return shops and read-aloud buttons in the design, for Satya to connect
- [ ] Needle prick help screen with fixed text, approved by a doctor
- [ ] Test the app with a person over 60

#### Satya
- [ ] Interview a pharmacist who sells insulin needles
- [ ] Compare Kannada voice models and pick one
- [ ] Reminder engine: work out when the box is three-quarters full
- [ ] Copy the reminder to one family member, if the user agrees
- [ ] Voice alerts in English and Kannada (see [Voice alerts](#voice-alerts))
- [ ] Read-aloud audio for every screen
- [ ] Return shops: data, Call and Directions
- [ ] Box trail: given, returned, collected

## Voice alerts

1. The reminder engine finds a box that is nearly full.
2. The app sends a notification. Tapping it opens the page with a large Play button.
3. The recorded message plays in the user's language, with the same words on screen.
4. The user presses "I returned it" or "Remind me tomorrow".

Example: "Your needle box is almost full. Please close it and take it to your pharmacy."

- Generate each fixed message once, save the audio file and reuse it.
- A Kannada speaker must approve every clip before use.
- Alerts are only about the box. No medicine, dose or blood sugar messages.
- For the needle prick screen, use a recorded human voice, not a generated one.
- Automatic phone calls for people without smartphones come later.

## Timeline

| Date | Goal |
|---|---|
| 26 December | Form live, hospital message sent, repo created |
| 27 to 28 December | Four interviews done |
| 30 December | Form closed, answers counted |
| 31 December | All slides sent to Stuthi |
| 2 January | Deck submitted, one day early |
| 3 January | Deck deadline |
| 9 to 23 January | Build the app |
| 3 February | Final |

## Branches

| Person | Branch |
|---|---|
| Stuthi | `stuthi-pharmacy` |
| Nimit | `nimit-backend` |
| Siri | `siri-screens` |
| Satya | `satya-voice` |

## GitHub rules

1. Work only on your own branch.
2. Do not push to `main`. Open a pull request, and Stuthi merges it.
3. Make small pull requests every day.
4. Pull the latest `main` before you start work.
5. Never upload the Gemini or voice API keys. Keep them in a `.env` file listed in `.gitignore`.
6. Never upload survey replies or interview notes that identify a person.

## Safety rule

Use only clean or dummy needles in the prototype and demo. Do not collect, open or carry anyone's used needles.
