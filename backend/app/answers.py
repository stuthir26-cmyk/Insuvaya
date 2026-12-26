"""The checked answers. The chatbot may only say what is written here.
Nimit writes them, and a pharmacist and a Kannada speaker check them."""

ANSWERS = [
    {
        "id": "return",
        "opens": "/shops",
        "words": ["where", "return", "give back", "shop", "pharmacy",
                  "ಎಲ್ಲಿ", "ಹಿಂತಿರುಗಿಸ", "ಅಂಗಡಿ"],
        "en": "Take your closed box to a return shop. Press the button below to see the shops.",
        "kn": "ಮುಚ್ಚಿದ ಡಬ್ಬಿಯನ್ನು ಹಿಂತಿರುಗಿಸುವ ಅಂಗಡಿಗೆ ಕೊಡಿ. ಅಂಗಡಿಗಳನ್ನು ನೋಡಲು ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ.",
    },
    {
        "id": "dustbin",
        "words": ["dustbin", "bin", "garbage", "trash", "throw", "toilet",
                  "ಕಸ", "ಬಿಸಾಡ", "ಎಸೆ"],
        "en": "No. Do not put loose needles in the dustbin. Put each used needle in your needle box.",
        "kn": "ಬೇಡ. ಸೂಜಿಯನ್ನು ಹಾಗೆಯೇ ಕಸದ ಬುಟ್ಟಿಗೆ ಹಾಕಬೇಡಿ. ಬಳಸಿದ ಪ್ರತಿ ಸೂಜಿಯನ್ನು ನಿಮ್ಮ ಸೂಜಿ ಡಬ್ಬಿಗೆ ಹಾಕಿ.",
    },
    {
        "id": "full",
        "opens": "/shops",
        "words": ["full", "filled", "close", "ತುಂಬಿ", "ತುಂಬಿದೆ", "ಮುಚ್ಚ"],
        "en": "Close the box tightly and take it to a return shop. Do not push more needles in.",
        "kn": "ಡಬ್ಬಿಯನ್ನು ಗಟ್ಟಿಯಾಗಿ ಮುಚ್ಚಿ, ಹಿಂತಿರುಗಿಸುವ ಅಂಗಡಿಗೆ ಕೊಡಿ. ಇನ್ನೂ ಸೂಜಿಗಳನ್ನು ಒಳಗೆ ತಳ್ಳಬೇಡಿ.",
    },
    {
        "id": "what_goes_in",
        "words": ["what can", "put in", "go in", "syringe", "lancet", "cap",
                  "ಏನು ಹಾಕ", "ಸಿರಿಂಜ್"],
        "en": "Put only used needles in the box. Do not put in medicines, cotton or other waste.",
        "kn": "ಡಬ್ಬಿಗೆ ಬಳಸಿದ ಸೂಜಿಗಳನ್ನು ಮಾತ್ರ ಹಾಕಿ. ಔಷಧಿ, ಹತ್ತಿ ಅಥವಾ ಬೇರೆ ಕಸ ಹಾಕಬೇಡಿ.",
    },
    {
        "id": "keep",
        "words": ["keep", "store", "child", "children", "safe place",
                  "ಇಡ", "ಮಕ್ಕಳ"],
        "en": "Keep the box closed, upright and away from children.",
        "kn": "ಡಬ್ಬಿಯನ್ನು ಮುಚ್ಚಿ, ನೇರವಾಗಿ, ಮಕ್ಕಳಿಗೆ ಸಿಗದ ಜಾಗದಲ್ಲಿ ಇಡಿ.",
    },
    {
        "id": "discount",
        "words": ["discount", "offer", "money", "free", "cost", "price",
                  "ರಿಯಾಯಿತಿ", "ಹಣ", "ಬೆಲೆ"],
        "en": "When the shop receives your closed box, a discount code appears on your My box page.",
        "kn": "ಅಂಗಡಿಯವರು ನಿಮ್ಮ ಮುಚ್ಚಿದ ಡಬ್ಬಿ ಪಡೆದ ಮೇಲೆ, ನನ್ನ ಡಬ್ಬಿ ಪುಟದಲ್ಲಿ ರಿಯಾಯಿತಿ ಕೋಡ್ ಕಾಣುತ್ತದೆ.",
    },
    {
        "id": "reminder",
        "opens": "/remind-me",
        "words": ["remind", "reminder", "notification", "daughter", "son",
                  "family", "ನೆನಪ", "ಮಗಳ", "ಕುಟುಂಬ"],
        "en": "The app can remind you and one family member when the box is nearly full.",
        "kn": "ಡಬ್ಬಿ ತುಂಬುತ್ತಾ ಬಂದಾಗ ಆ್ಯಪ್ ನಿಮಗೂ ನಿಮ್ಮ ಕುಟುಂಬದ ಒಬ್ಬರಿಗೂ ನೆನಪಿಸುತ್ತದೆ.",
    },
]

MEDICAL = {
    "en": "I cannot help with medicines or doses. Please ask your doctor or pharmacist.",
    "kn": "ಔಷಧಿ ಅಥವಾ ಡೋಸ್ ಬಗ್ಗೆ ನಾನು ಹೇಳಲಾರೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ವೈದ್ಯರನ್ನು ಅಥವಾ ಔಷಧಿ ಅಂಗಡಿಯವರನ್ನು ಕೇಳಿ.",
}

UNKNOWN = {
    "en": "I do not know that. I only help with used needles and this app. You can call a pharmacist from the shops page.",
    "kn": "ಅದು ನನಗೆ ಗೊತ್ತಿಲ್ಲ. ಬಳಸಿದ ಸೂಜಿ ಮತ್ತು ಈ ಆ್ಯಪ್ ಬಗ್ಗೆ ಮಾತ್ರ ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ಅಂಗಡಿಗಳ ಪುಟದಿಂದ ಔಷಧಿ ಅಂಗಡಿಗೆ ಕರೆ ಮಾಡಬಹುದು.",
}
