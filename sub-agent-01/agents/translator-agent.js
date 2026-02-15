/**
 * Translator Agent Module
 * Simple keyword replacement for translating Thai to English.
 */
function translate(text) {
    if (!text) return text;

    let translatedText = text;

    // Simple dictionary
    const dictionary = {
        'ไฟไหม้': 'Fire',
        'ระเบิด': 'Explosion',
        'ชน': 'Crash',
        'ตาย': 'Fatality',
        'บาดเจ็บ': 'Injury',
        'ด่วน': 'Urgent'
    };

    // Replace keywords
    for (const [thai, english] of Object.entries(dictionary)) {
        const regex = new RegExp(thai, 'g');
        translatedText = translatedText.replace(regex, english);
    }

    return translatedText;
}

module.exports = { translate };
