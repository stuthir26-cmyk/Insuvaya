// Insuvaya survey: creates a Google Form in English and Kannada.
// 1. Open script.google.com and choose New project.  2. Delete what is there and paste all of this.
// 3. Click Run and allow access to your own account.  4. Open the links shown in the log.
function createInsuvayaForm() {
  var form = FormApp.create('Insuvaya survey');
  form.setTitle("Used injection needles at home: short survey\nಮನೆಯಲ್ಲಿ ಬಳಸಿದ ಇಂಜೆಕ್ಷನ್ ಸೂಜಿಗಳು: ಚಿಕ್ಕ ಸಮೀಕ್ಷೆ");
  form.setDescription("We are students studying what happens to used injection needles at home. This takes about 3 minutes. Taking part is your choice, and you can stop at any time. Please do not write your name, phone number or medical records. This is not medical advice.\nಮನೆಯಲ್ಲಿ ಬಳಸಿದ ಇಂಜೆಕ್ಷನ್ ಸೂಜಿಗಳು ಏನಾಗುತ್ತವೆ ಎಂದು ತಿಳಿಯಲು ನಾವು ವಿದ್ಯಾರ್ಥಿಗಳು ಈ ಸಮೀಕ್ಷೆ ಮಾಡುತ್ತಿದ್ದೇವೆ. ಇದಕ್ಕೆ ಸುಮಾರು 3 ನಿಮಿಷ ಬೇಕು. ಭಾಗವಹಿಸುವುದು ನಿಮ್ಮ ಇಷ್ಟ. ಯಾವಾಗ ಬೇಕಾದರೂ ನಿಲ್ಲಿಸಬಹುದು. ದಯವಿಟ್ಟು ಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ವೈದ್ಯಕೀಯ ದಾಖಲೆ ಬರೆಯಬೇಡಿ. ಇದು ವೈದ್ಯಕೀಯ ಸಲಹೆ ಅಲ್ಲ.");
  form.setProgressBar(true);
  form.setConfirmationMessage("Thank you for your help.\nನಿಮ್ಮ ಸಹಾಯಕ್ಕೆ ಧನ್ಯವಾದಗಳು.");
  var item;

  item = form.addMultipleChoiceItem().setTitle("I am 18 or older and I agree to take part.\nನನಗೆ 18 ವರ್ಷ ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ವಯಸ್ಸಾಗಿದೆ. ಭಾಗವಹಿಸಲು ಒಪ್ಪುತ್ತೇನೆ.").setRequired(true);
  item.setChoices([
    item.createChoice("Yes / ಹೌದು", FormApp.PageNavigationType.CONTINUE),
    item.createChoice("No / ಇಲ್ಲ", FormApp.PageNavigationType.SUBMIT)
  ]);
  form.addPageBreakItem().setTitle('About injections at home / ಮನೆಯಲ್ಲಿ ಇಂಜೆಕ್ಷನ್');

  item = form.addMultipleChoiceItem().setTitle("Does anyone in your home take injections at home?\nನಿಮ್ಮ ಮನೆಯಲ್ಲಿ ಯಾರಾದರೂ ಮನೆಯಲ್ಲೇ ಇಂಜೆಕ್ಷನ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತಾರೆಯೇ?").setRequired(true);
  item.setChoices([
    item.createChoice("Yes, I do / ಹೌದು, ನಾನು", FormApp.PageNavigationType.CONTINUE),
    item.createChoice("Yes, a family member does / ಹೌದು, ಕುಟುಂಬದ ಸದಸ್ಯರು", FormApp.PageNavigationType.CONTINUE),
    item.createChoice("No / ಇಲ್ಲ", FormApp.PageNavigationType.SUBMIT)
  ]);
  form.addPageBreakItem().setTitle('About used needles / ಬಳಸಿದ ಸೂಜಿಗಳು');

  form.addMultipleChoiceItem().setTitle("How old is the person who takes the injection?\nಇಂಜೆಕ್ಷನ್ ತೆಗೆದುಕೊಳ್ಳುವವರ ವಯಸ್ಸು ಎಷ್ಟು?").setRequired(true)
    .setChoiceValues(["Under 18 / 18ಕ್ಕಿಂತ ಕಡಿಮೆ", "18 to 39 / 18 ರಿಂದ 39", "40 to 59 / 40 ರಿಂದ 59", "60 to 69 / 60 ರಿಂದ 69", "70 or older / 70 ಅಥವಾ ಹೆಚ್ಚು"]);

  form.addMultipleChoiceItem().setTitle("What is the injection for?\nಯಾವ ಇಂಜೆಕ್ಷನ್?").setRequired(true)
    .setChoiceValues(["Insulin / ಇನ್ಸುಲಿನ್", "Weekly injection for diabetes or weight / ಮಧುಮೇಹ ಅಥವಾ ತೂಕಕ್ಕಾಗಿ ವಾರದ ಇಂಜೆಕ್ಷನ್", "Not sure / ಗೊತ್ತಿಲ್ಲ"]).showOtherOption(true);

  form.addMultipleChoiceItem().setTitle("About how many injections are taken in a week?\nವಾರಕ್ಕೆ ಸುಮಾರು ಎಷ್ಟು ಇಂಜೆಕ್ಷನ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತಾರೆ?").setRequired(true)
    .setChoiceValues(["1 or 2 / 1 ಅಥವಾ 2", "3 to 7 / 3 ರಿಂದ 7", "8 to 14 / 8 ರಿಂದ 14", "More than 14 / 14ಕ್ಕಿಂತ ಹೆಚ್ಚು"]);

  form.addMultipleChoiceItem().setTitle("Where did the last used needle go?\nಕೊನೆಯದಾಗಿ ಬಳಸಿದ ಸೂಜಿಯನ್ನು ಎಲ್ಲಿ ಹಾಕಿದಿರಿ?").setRequired(true)
    .setChoiceValues(["Straight into the household bin / ನೇರವಾಗಿ ಮನೆಯ ಕಸದ ಬುಟ್ಟಿಗೆ", "Into the bin, inside a bottle or box / ಬಾಟಲಿ ಅಥವಾ ಡಬ್ಬಿಯಲ್ಲಿ ಹಾಕಿ ಕಸದ ಬುಟ್ಟಿಗೆ", "Returned to a hospital, clinic or pharmacy / ಆಸ್ಪತ್ರೆ, ಕ್ಲಿನಿಕ್ ಅಥವಾ ಔಷಧಿ ಅಂಗಡಿಗೆ ಹಿಂತಿರುಗಿಸಿದೆವು", "Toilet, drain or outside / ಶೌಚಾಲಯ, ಚರಂಡಿ ಅಥವಾ ಹೊರಗೆ", "It is still at home / ಇನ್ನೂ ಮನೆಯಲ್ಲಿದೆ", "I do not know / ಗೊತ್ತಿಲ್ಲ"]).showOtherOption(true);

  form.addMultipleChoiceItem().setTitle("How many times is one needle usually used?\nಒಂದು ಸೂಜಿಯನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಎಷ್ಟು ಬಾರಿ ಬಳಸುತ್ತೀರಿ?").setRequired(true)
    .setChoiceValues(["Once / ಒಂದು ಬಾರಿ", "2 or 3 times / 2 ಅಥವಾ 3 ಬಾರಿ", "4 or 5 times / 4 ಅಥವಾ 5 ಬಾರಿ", "More than 5 times / 5ಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಾರಿ", "I do not know / ಗೊತ್ತಿಲ್ಲ"]);

  form.addCheckboxItem().setTitle("Has a used needle from your home ever pricked anyone by accident? Choose all that apply.\nನಿಮ್ಮ ಮನೆಯ ಬಳಸಿದ ಸೂಜಿ ಯಾರಿಗಾದರೂ ಆಕಸ್ಮಿಕವಾಗಿ ಚುಚ್ಚಿದೆಯೇ? ಅನ್ವಯಿಸುವ ಎಲ್ಲವನ್ನೂ ಆರಿಸಿ.").setRequired(true)
    .setChoiceValues(["The person who injects / ಇಂಜೆಕ್ಷನ್ ತೆಗೆದುಕೊಳ್ಳುವವರಿಗೆ", "Someone else at home / ಮನೆಯ ಬೇರೆಯವರಿಗೆ", "Someone who handles our garbage / ನಮ್ಮ ಕಸ ತೆಗೆಯುವವರಿಗೆ", "No / ಇಲ್ಲ", "I do not know / ಗೊತ್ತಿಲ್ಲ"]);

  form.addCheckboxItem().setTitle("Who has told you how to throw away used needles? Choose all that apply.\nಬಳಸಿದ ಸೂಜಿಯನ್ನು ಹೇಗೆ ಬಿಸಾಡಬೇಕು ಎಂದು ನಿಮಗೆ ಯಾರು ಹೇಳಿದ್ದಾರೆ? ಅನ್ವಯಿಸುವ ಎಲ್ಲವನ್ನೂ ಆರಿಸಿ.").setRequired(true)
    .setChoiceValues(["Doctor or nurse / ವೈದ್ಯರು ಅಥವಾ ನರ್ಸ್", "Pharmacist / ಔಷಧಿ ಅಂಗಡಿಯವರು", "Internet or leaflet / ಇಂಟರ್ನೆಟ್ ಅಥವಾ ಮಾಹಿತಿ ಪತ್ರ", "No one / ಯಾರೂ ಇಲ್ಲ"]);

  form.addMultipleChoiceItem().setTitle("Where do you usually get needles?\nಸೂಜಿಗಳನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಎಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳುತ್ತೀರಿ?").setRequired(true)
    .setChoiceValues(["Nearby pharmacy / ಹತ್ತಿರದ ಔಷಧಿ ಅಂಗಡಿ", "Hospital pharmacy / ಆಸ್ಪತ್ರೆಯ ಔಷಧಿ ಅಂಗಡಿ", "Online / ಆನ್‌ಲೈನ್"]).showOtherOption(true);

  form.addMultipleChoiceItem().setTitle("How often did you visit that place in the last 3 months?\nಕಳೆದ 3 ತಿಂಗಳಲ್ಲಿ ಅಲ್ಲಿಗೆ ಎಷ್ಟು ಬಾರಿ ಹೋಗಿದ್ದೀರಿ?").setRequired(true)
    .setChoiceValues(["Not at all / ಒಮ್ಮೆಯೂ ಇಲ್ಲ", "Once / ಒಂದು ಬಾರಿ", "2 or 3 times / 2 ಅಥವಾ 3 ಬಾರಿ", "4 or more times / 4 ಅಥವಾ ಹೆಚ್ಚು ಬಾರಿ"]);

  form.addCheckboxItem().setTitle("If you had to carry a closed box of used needles back to a shop, what would make it difficult? Choose all that apply.\nಬಳಸಿದ ಸೂಜಿಗಳ ಮುಚ್ಚಿದ ಡಬ್ಬಿಯನ್ನು ಅಂಗಡಿಗೆ ಹಿಂತಿರುಗಿಸಬೇಕಾದರೆ ಏನು ಕಷ್ಟವಾಗಬಹುದು? ಅನ್ವಯಿಸುವ ಎಲ್ಲವನ್ನೂ ಆರಿಸಿ.").setRequired(true)
    .setChoiceValues(["The shop is far / ಅಂಗಡಿ ದೂರ", "I would forget / ಮರೆತುಹೋಗಬಹುದು", "I am afraid of a prick / ಸೂಜಿ ಚುಚ್ಚುವ ಭಯ", "I would feel embarrassed / ಮುಜುಗರವಾಗಬಹುದು", "The shop may refuse / ಅಂಗಡಿಯವರು ನಿರಾಕರಿಸಬಹುದು", "Nothing / ಯಾವುದೂ ಇಲ್ಲ"]).showOtherOption(true);

  form.addMultipleChoiceItem().setTitle("Which language is easiest for the person who injects to read?\nಇಂಜೆಕ್ಷನ್ ತೆಗೆದುಕೊಳ್ಳುವವರಿಗೆ ಯಾವ ಭಾಷೆ ಓದಲು ಸುಲಭ?").setRequired(true)
    .setChoiceValues(["Kannada / ಕನ್ನಡ", "English / ಇಂಗ್ಲಿಷ್", "Hindi / ಹಿಂದಿ", "Reading is difficult, listening is easier / ಓದುವುದು ಕಷ್ಟ, ಕೇಳುವುದು ಸುಲಭ"]).showOtherOption(true);

  form.addCheckboxItem().setTitle("Which of these does the person who injects do alone on a phone? Choose all that apply.\nಇಂಜೆಕ್ಷನ್ ತೆಗೆದುಕೊಳ್ಳುವವರು ಫೋನ್‌ನಲ್ಲಿ ಯಾವುದನ್ನು ತಾವೇ ಮಾಡುತ್ತಾರೆ? ಅನ್ವಯಿಸುವ ಎಲ್ಲವನ್ನೂ ಆರಿಸಿ.").setRequired(true)
    .setChoiceValues(["Phone calls / ಫೋನ್ ಕರೆ", "WhatsApp messages / ವಾಟ್ಸ್ಆ್ಯಪ್ ಸಂದೇಶ", "WhatsApp voice notes / ವಾಟ್ಸ್ಆ್ಯಪ್ ಧ್ವನಿ ಸಂದೇಶ", "UPI payments / ಯುಪಿಐ ಪಾವತಿ", "Needs help with the phone / ಫೋನ್ ಬಳಸಲು ಸಹಾಯ ಬೇಕು"]);

  form.addParagraphTextItem().setTitle("Optional: what is the hardest part of handling used needles at home? Please leave out names and medical details.\nಐಚ್ಛಿಕ: ಮನೆಯಲ್ಲಿ ಬಳಸಿದ ಸೂಜಿಗಳ ವಿಷಯದಲ್ಲಿ ಅತ್ಯಂತ ಕಷ್ಟವಾದುದು ಯಾವುದು? ಹೆಸರು ಮತ್ತು ವೈದ್ಯಕೀಯ ವಿವರ ಬರೆಯಬೇಡಿ.");

  Logger.log('Edit the form: ' + form.getEditUrl());
  Logger.log('Share this link: ' + form.getPublishedUrl());
}
