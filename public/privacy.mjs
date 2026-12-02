const privateDetails = [
  ['email address', /[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i],
  ['password', /\b(?:password|passcode|pwd)\s*(?:is\b|[:=])\s*\S/i],
  ['address', /\b(?:(?:my|our|home|mailing|street)\s+address\s*(?:is\b|[:=])|I live at\b|address\s*[:=])\s*\S/i],
  ['address', /\b\d{1,6}\s+(?:[\w'-]+\s+){1,5}(?:street|st|avenue|ave|road|rd|lane|ln|drive|dr|boulevard|blvd|court|ct|way|terrace|place|pl)\b/i],
  ['phone number', /(?:^|[^\w])(?:\+?1[ .-]?)?(?:\(\d{3}\)|\d{3})[ .-]?\d{3}[ .-]?\d{4}(?!\d)|\b(?:phone|mobile|cell)(?:\s+number)?\s*(?:is\b|[:=])\s*\+?\(?\d|\+\d{1,3}(?:[ ()-]*\d){7,12}\b/i],
  ['student ID', /\bstudent\s+id\s*(?:is\b|[:=])\s*\S/i],
  ['name', /\bmy (?:full )?name is\s+\S/i],
];

export function privacyMessage(text) {
  const match = privateDetails.find(([, pattern]) => pattern.test(text));
  return match ? 'Please remove the ' + match[0] + ' before sending your question.' : '';
}
