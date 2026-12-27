export interface FAQItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FAQItem[] = [
  {
    question: 'How do I add fractions with different denominators?',
    answer:
      'Find the least common denominator (LCD), which is the least common multiple of both denominators. Convert each fraction into an equivalent fraction with that denominator, add the numerators while keeping the denominator unchanged, and simplify using the greatest common divisor (GCD). For example, 1/2 + 1/3 becomes 3/6 + 2/6 = 5/6.',
  },
  {
    question: 'Can this calculator handle mixed numbers like 2 1/4 × 2/3?',
    answer:
      'Yes. Enter the whole number, numerator, and denominator in the separate fields for each operand. The calculator automatically converts mixed numbers to improper fractions first (2 1/4 becomes 9/4), performs the operation (9/4 × 2/3 = 18/12), simplifies to 3/2, and shows the mixed number result 1 1/2.',
  },
  {
    question: 'How does converting a decimal like 0.75 to a fraction work?',
    answer:
      'Switch to the Decimal to Fraction tab and enter 0.75. Count the digits after the decimal point (two places, so the denominator is 100), write 75/100, and divide top and bottom by their greatest common divisor (25) to obtain 3/4.',
  },
  {
    question: 'Why does division flip the second fraction?',
    answer:
      'Dividing by a number is the same as multiplying by its reciprocal. When you flip the second fraction (swapping its numerator and denominator) and change ÷ to ×, you preserve the exact mathematical value while turning division into straightforward multiplication.',
  },
  {
    question: 'How accurate are the calculations and decimal outputs?',
    answer:
      'Every fraction operation uses exact integer (BigInt) rational arithmetic rather than floating-point approximations, so numerators and denominators never suffer rounding drift. Decimal outputs show exact terminating digits or round repeating decimals cleanly to six decimal places marked with an ellipsis.',
  },
  {
    question: 'Why can’t a denominator be zero?',
    answer:
      'Division by zero is mathematically undefined because no finite number multiplied by zero can produce a non-zero numerator. If you enter 0 in a denominator field or attempt to divide by a fraction equal to 0, the calculator displays a clear validation message.',
  },
  {
    question: 'Is my calculation history uploaded anywhere?',
    answer:
      'No. This fraction calculator runs entirely in your browser with no sign-up, backend server, or external API calls. Your recent calculations and cookie preference are stored only in your device’s localStorage and can be cleared at any time.',
  },
];
