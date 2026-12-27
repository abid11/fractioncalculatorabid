import type { BlogArticle } from './articleTypes';

export const ARTICLES_PART_1: BlogArticle[] = [
  {
    slug: 'how-to-add-fractions-with-different-denominators',
    title: 'How to Add Fractions with Different Denominators',
    metaTitle: 'How to Add Fractions with Different Denominators | Guide',
    metaDescription:
      'Learn step by step how to add fractions with unlike denominators using the least common denominator (LCD), worked examples, and quick tips.',
    category: 'Operations',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readTime: '6 min read',
    excerpt:
      'A clear method for finding the least common denominator, building equivalent fractions, combining numerators, and simplifying the final answer.',
    calculatorMode: 'calculate',
    calculatorLabel: 'Try adding fractions in the calculator',
    intro: [
      'Adding fractions feels straightforward when the bottom numbers match: one-fifth plus two-fifths is simply three-fifths because you are counting pieces of the exact same size. The moment the denominators differ, however, you are trying to combine pieces cut to different scales. Half of a circle and one-third of a circle cannot be counted together directly as two of anything until you slice both circles into matching segments.',
      'That is the core purpose of a common denominator. Rather than inventing a new rule, finding a common denominator rewrites each fraction as an equivalent version of itself so that both fractions speak the same unit language. Once they share a bottom number, adding becomes ordinary whole-number addition across the top.',
    ],
    sections: [
      {
        heading: 'Why You Cannot Add Denominators Directly',
        paragraphs: [
          'The most frequent error when adding fractions is adding across both the top and bottom rows, turning 1/2 + 1/3 into 2/5. A quick sanity check proves that cannot be right: 2/5 equals 0.4, which is actually smaller than 1/2 (0.5). Adding a positive third should make 1/2 larger, never smaller.',
          'Think of the denominator as the label of the unit, much like centimeters or ounces. You would never add 1 meter and 2 centimeters and call the answer 3 something-else. You convert both measurements into the same unit first. With fractions, the unit is the denominator, so both fractions must share one before you combine their numerators.',
        ],
      },
      {
        heading: 'Step-by-Step Method Using the Least Common Denominator',
        paragraphs: [
          'The least common denominator (LCD) is the smallest positive integer that both original denominators divide into evenly. Using the LCD rather than simply multiplying the denominators keeps the numbers compact and cuts down on simplification work later.',
          'Follow these four steps for any pair of unlike fractions:',
        ],
        bulletPoints: [
          'List multiples of each denominator until you locate the smallest multiple they share (their LCM).',
          'Determine what factor turns each original denominator into the LCD, then multiply both numerator and denominator by that same factor.',
          'Add the newly scaled numerators together and keep the common denominator unchanged.',
          'Check whether the sum can be reduced by dividing top and bottom by their greatest common divisor (GCD). If the numerator is larger than the denominator, convert to a mixed number if needed.',
        ],
        example: {
          title: 'Worked Example: 1/2 + 1/3',
          problem: 'Add 1/2 and 1/3 and simplify the result.',
          steps: [
            'Multiples of 2 are 2, 4, 6, 8. Multiples of 3 are 3, 6, 9. The least common denominator is 6.',
            'Convert 1/2 to sixths: (1 × 3) / (2 × 3) = 3/6.',
            'Convert 1/3 to sixths: (1 × 2) / (3 × 2) = 2/6.',
            'Add the numerators over the shared denominator: (3 + 2) / 6 = 5/6.',
            'Since GCD(5, 6) = 1, the fraction 5/6 is already in lowest terms.',
          ],
          answer: '1/2 + 1/3 = 5/6 (about 0.8333)',
        },
      },
      {
        heading: 'Working with Three Fractions or Larger Denominators',
        paragraphs: [
          'When denominators are larger—say 12 and 18—listing multiples takes a few seconds longer, so prime factorization gives a faster route. Factor 12 as 2² × 3 and 18 as 2 × 3². To build the LCM, take the highest power of every prime factor that appears: 2² × 3² = 4 × 9 = 36.',
          'If you prefer multiplying the two denominators directly (often called the butterfly method), you always get a valid common denominator: a/b + c/d = (ad + bc) / bd. For 1/2 + 1/3, that produces (3 + 2) / 6 = 5/6 directly. Just remember that when b and d share a factor—such as 6 and 8—the butterfly product (48) is larger than the LCD (24), so you will need to simplify the sum at the end.',
        ],
        example: {
          title: 'Worked Example: 5/6 + 3/8',
          problem: 'Add 5/6 and 3/8 using the LCD.',
          steps: [
            'Multiples of 6: 6, 12, 18, 24. Multiples of 8: 8, 16, 24. So LCD = 24.',
            'Scale 5/6 by 4/4 to get 20/24.',
            'Scale 3/8 by 3/3 to get 9/24.',
            'Add numerators: (20 + 9) / 24 = 29/24.',
            'Convert the improper fraction: 29 ÷ 24 = 1 remainder 5, giving 1 5/24.',
          ],
          answer: '5/6 + 3/8 = 29/24 = 1 5/24',
        },
      },
      {
        heading: 'Adding Mixed Numbers with Unlike Denominators',
        paragraphs: [
          'You have two reliable choices for mixed numbers. First, you can add the whole numbers separately from the fractional parts, find the LCD for the fractions, and carry over 1 whole whenever the fractional sum reaches or exceeds 1. Second, you can convert both mixed numbers into improper fractions, add them with a common denominator, and convert back. Converting to improper fractions is slightly slower on small numbers but eliminates carrying mistakes, which is why calculators and algebra courses favor it.',
          'Whenever you want to verify your homework or inspect visual fraction bars showing how two differently sized pieces align on a single scale, open our fraction calculator and try switching the denominators. Seeing 3/6 and 2/6 side by side makes the answer 5/6 immediately intuitive.',
        ],
      },
    ],
    relatedSlugs: [
      'subtracting-fractions-step-by-step',
      'equivalent-fractions-explained',
      'simplifying-fractions-explained',
    ],
  },
  {
    slug: 'how-to-multiply-and-divide-fractions',
    title: 'How to Multiply and Divide Fractions',
    metaTitle: 'How to Multiply and Divide Fractions — Clear Examples',
    metaDescription:
      'Master multiplying and dividing fractions, mixed numbers, cross-canceling, and reciprocals with step-by-step worked examples.',
    category: 'Operations',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readTime: '6 min read',
    excerpt:
      'Learn why multiplication needs no common denominator, how cross-canceling saves time, and why dividing by a fraction flips the divisor.',
    calculatorMode: 'calculate',
    calculatorLabel: 'Practice multiplying & dividing fractions',
    intro: [
      'Many learners are pleasantly surprised to discover that multiplying fractions is actually simpler than adding them. You never need to search for a least common denominator or build matching slices. Instead, you multiply straight across the top and straight across the bottom, then simplify the result.',
      'Dividing fractions builds directly on that same rule with one extra step: flipping the second fraction into its reciprocal before multiplying. Once you understand why reciprocals work, both operations become reliable, fast, and easy to check mentally.',
    ],
    sections: [
      {
        heading: 'Multiplying Two Proper Fractions',
        paragraphs: [
          'Multiplying a fraction by another fraction means taking a fraction of a fraction. If you read 2/3 × 1/2 as "two-thirds of one-half," it makes sense that the answer should be smaller than 1/2. Specifically, taking two-thirds of a half leaves one-third of the whole.',
          'Algebraically, the rule is written (a/b) × (c/d) = (a × c) / (b × d). If you spot a common factor shared between any numerator and any denominator before multiplying, you can divide it out early—a technique known as cross-canceling. Cross-canceling keeps intermediate products small and often eliminates the need to reduce at the end.',
        ],
        example: {
          title: 'Worked Example: 2 1/4 × 2/3',
          problem: 'Multiply the mixed number 2 1/4 by 2/3.',
          steps: [
            'Convert the mixed number to an improper fraction: 2 1/4 = (2 × 4 + 1) / 4 = 9/4.',
            'Multiply numerators and denominators straight across: (9 × 2) / (4 × 3) = 18/12.',
            'Find the greatest common divisor of 18 and 12, which is 6.',
            'Divide top and bottom by 6: 18/12 = 3/2.',
            'Convert 3/2 to a mixed number: 3 ÷ 2 = 1 remainder 1, giving 1 1/2.',
          ],
          answer: '2 1/4 × 2/3 = 3/2 = 1 1/2 (1.5)',
        },
      },
      {
        heading: 'How Division Works: Multiplying by the Reciprocal',
        paragraphs: [
          'A reciprocal is the multiplicative inverse of a number—the value you multiply it by to get 1. For any non-zero fraction c/d, its reciprocal is d/c because (c/d) × (d/c) = 1. Dividing by a number is always identical to multiplying by its reciprocal, whether you are dividing by a whole number (÷ 2 is the same as × 1/2) or by a fraction.',
          'Think about a concrete question: how many quarter-cups fit inside five-eighths of a cup? That is the division problem 5/8 ÷ 1/4. Because each whole holds 4 quarters, 5/8 holds 4 times as many quarters as wholes: 5/8 × 4/1 = 20/8 = 5/2 = 2 1/2 quarter-cups. Dividing by a fraction smaller than 1 always produces a larger result, because smaller pieces fit more times into the same amount.',
        ],
        example: {
          title: 'Worked Example: 5/8 ÷ 1/4',
          problem: 'Divide 5/8 by 1/4 and express as a mixed number.',
          steps: [
            'Keep the first fraction: 5/8.',
            'Change division (÷) to multiplication (×).',
            'Flip the second fraction to its reciprocal: 1/4 becomes 4/1.',
            'Multiply straight across: (5 × 4) / (8 × 1) = 20/8.',
            'Simplify using GCD(20, 8) = 4: 20/8 = 5/2 = 2 1/2.',
          ],
          answer: '5/8 ÷ 1/4 = 5/2 = 2 1/2 (2.5)',
        },
      },
      {
        heading: 'Common Pitfalls with Mixed Numbers and Zero',
        paragraphs: [
          'The number-one mistake in fraction multiplication is multiplying the whole numbers together and the fractions together separately—for example, claiming 2 1/4 × 1 1/2 equals 2 1/8. That drops the cross terms (2 × 1/2 and 1 × 1/4). Always convert mixed numbers into improper fractions first so every part gets multiplied cleanly.',
          'Also watch out for zero. Multiplying any fraction by 0 yields 0, while dividing by 0 (or by a fraction like 0/5 whose numerator is 0) is undefined because zero has no reciprocal. Finally, remember to check signs when negative numbers are involved: two negative fractions multiply or divide to a positive result, while one negative and one positive yield a negative result.',
        ],
      },
    ],
    relatedSlugs: [
      'mixed-numbers-and-improper-fractions',
      'simplifying-fractions-explained',
      'common-fraction-mistakes',
    ],
  },
  {
    slug: 'simplifying-fractions-explained',
    title: 'Simplifying Fractions Explained: GCD and Lowest Terms',
    metaTitle: 'Simplifying Fractions Explained — GCD & Step-by-Step Guide',
    metaDescription:
      'Understand what simplest form means, how to find the greatest common divisor (GCD), and how the Euclidean algorithm reduces any fraction quickly.',
    category: 'Core Concepts',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Why we reduce fractions to lowest terms, how to spot common factors rapidly, and how the Euclidean algorithm handles large numbers effortlessly.',
    calculatorMode: 'simplify',
    calculatorLabel: 'Simplify a fraction automatically',
    intro: [
      'Saying a survey showed 18/24 of participants agreed is mathematically identical to saying 3/4 agreed, yet 3/4 is far easier to picture and compare. Reducing a fraction to lowest terms—also called simplifying—strips away redundant common factors without changing the underlying value.',
      'A fraction is fully simplified when the only positive integer dividing both its numerator and denominator evenly is 1. When that condition holds, the two numbers are called relatively prime or coprime.',
    ],
    sections: [
      {
        heading: 'Two Ways to Reduce: Repeated Division vs. GCD',
        paragraphs: [
          'For everyday fractions with small numbers, repeated division works nicely. If both numbers are even, divide both by 2. If both end in 0 or 5, divide by 5. If the sum of digits in each number is divisible by 3, divide by 3. Repeat until no shared factor remains.',
          'For larger fractions, computing the greatest common divisor (GCD) once gives the answer in a single division step. The fastest systematic tool for finding a GCD—used inside calculators and computer algebra systems alike—is the Euclidean algorithm.',
        ],
        bulletPoints: [
          'Divisible by 2: last digit is even (0, 2, 4, 6, 8).',
          'Divisible by 3: sum of the digits is a multiple of 3.',
          'Divisible by 5: last digit is 0 or 5.',
          'Divisible by 10: last digit is 0 (cancel matching trailing zeros directly).',
        ],
        example: {
          title: 'Worked Example: Simplify 18/24',
          problem: 'Reduce 18/24 to lowest terms using the GCD.',
          steps: [
            'List positive factors of 18: 1, 2, 3, 6, 9, 18.',
            'List positive factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.',
            'The largest factor shared by both lists is 6, so GCD(18, 24) = 6.',
            'Divide numerator and denominator by 6: (18 ÷ 6) / (24 ÷ 6) = 3/4.',
          ],
          answer: '18/24 = 3/4',
        },
      },
      {
        heading: 'Using the Euclidean Algorithm on Large Fractions',
        paragraphs: [
          'Listing all factors of 1,071 and 462 would be tedious and error-prone. Euclid’s algorithm sidesteps factoring entirely using remainders: divide the larger number by the smaller, replace the larger number with the smaller and the smaller with the remainder, and repeat until the remainder hits 0. The last non-zero divisor is the GCD.',
          'Let us test that on 462/1,071: 1,071 = 2 × 462 + 147. Next, 462 = 3 × 147 + 21. Finally, 147 = 7 × 21 + 0. Because the remainder is now 0, the GCD is 21. Dividing both 462 and 1,071 by 21 gives 22/51 cleanly in seconds.',
        ],
        example: {
          title: 'Worked Example: Simplify 45/60',
          problem: 'Reduce 45/60 using the Euclidean algorithm.',
          steps: [
            '60 = 1 × 45 + 15.',
            '45 = 3 × 15 + 0. Remainder is 0, so GCD = 15.',
            'Divide top and bottom by 15: (45 ÷ 15) / (60 ÷ 15) = 3/4.',
          ],
          answer: '45/60 = 3/4',
        },
      },
      {
        heading: 'Simplifying Improper Fractions and Mixed Numbers',
        paragraphs: [
          'When the numerator is larger than the denominator, such as 21/14, divide out the GCD first (7) to get 3/2. From there you can leave it as the simplified improper fraction 3/2—preferred in algebra—or write it as the mixed number 1 1/2—preferred in cooking and carpentry. Both are considered simplified because the fractional part 1/2 cannot be reduced further.',
          'You should never simplify away a negative sign by dropping it, and remember that a negative denominator such as 3/(−4) is conventionally rewritten as −3/4. To inspect the exact Euclidean division steps on any fraction you enter, switch our tool to Simplify mode.',
        ],
      },
    ],
    relatedSlugs: [
      'equivalent-fractions-explained',
      'mixed-numbers-and-improper-fractions',
      'how-to-convert-decimals-to-fractions',
    ],
  },
  {
    slug: 'mixed-numbers-and-improper-fractions',
    title: 'Mixed Numbers and Improper Fractions: Complete Conversion Guide',
    metaTitle: 'Mixed Numbers & Improper Fractions — How to Convert Both Ways',
    metaDescription:
      'Learn how to convert mixed numbers to improper fractions and back again, handle negative mixed numbers safely, and know which form to use.',
    category: 'Conversions',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'A straightforward breakdown of improper fractions versus mixed numbers, exact conversion formulas, and how negative signs behave.',
    calculatorMode: 'calculate',
    calculatorLabel: 'Calculate with mixed numbers now',
    intro: [
      'Fractions representing values greater than 1 can be written in two interchangeable formats. An improper fraction keeps everything above a single fraction bar—like 9/4—where the numerator is greater than or equal to the denominator. A mixed number separates the whole units from the leftover proper fraction—like 2 1/4.',
      'Neither format is more accurate than the other, and neither one is actually "wrong" despite the misleading word improper. Each simply shines in a different situation: improper fractions make arithmetic far cleaner, while mixed numbers communicate everyday quantities instantly.',
    ],
    sections: [
      {
        heading: 'Converting a Mixed Number to an Improper Fraction',
        paragraphs: [
          'Every whole unit contains as many equal pieces as the denominator tells you. In 2 1/4, each whole equals 4 fourths, so 2 wholes equal 2 × 4 = 8 fourths. Add the extra 1 fourth sitting next to it, and you have 9 fourths total: 9/4.',
          'The compact formula is: (whole × denominator + numerator) / denominator. Always keep the original denominator unchanged.',
        ],
        example: {
          title: 'Worked Example: Convert 3 5/8 to an Improper Fraction',
          problem: 'Rewrite 3 5/8 as an improper fraction.',
          steps: [
            'Multiply the whole number by the denominator: 3 × 8 = 24.',
            'Add the numerator: 24 + 5 = 29.',
            'Place the sum over the original denominator 8: 29/8.',
          ],
          answer: '3 5/8 = 29/8',
        },
      },
      {
        heading: 'Converting an Improper Fraction to a Mixed Number',
        paragraphs: [
          'To move in the opposite direction, treat the fraction bar as division. Divide the numerator by the denominator to obtain a whole-number quotient and a remainder. The quotient becomes the whole number, the remainder becomes the new numerator, and the denominator stays the same.',
          'If the remainder is 0, there is no fractional part left—the fraction equals an exact whole number (for instance, 12/4 = 3). And remember to simplify the remaining fractional part if possible, turning 10/4 into 2 2/4 and then 2 1/2.',
        ],
        example: {
          title: 'Worked Example: Convert 17/5 to a Mixed Number',
          problem: 'Rewrite 17/5 as a mixed number.',
          steps: [
            'Divide 17 by 5: 5 fits into 17 three whole times (3 × 5 = 15).',
            'Subtract to find the remainder: 17 − 15 = 2.',
            'Write the quotient as the whole number and the remainder over 5.',
          ],
          answer: '17/5 = 3 2/5',
        },
      },
      {
        heading: 'Handling Negative Mixed Numbers Carefully',
        paragraphs: [
          'Negative mixed numbers trip up many students because the minus sign applies to the entire quantity, not just the whole part. For instance, −2 1/4 means −(2 + 1/4), which equals −9/4 (or −2.25). If you mistakenly calculated (−2 × 4 + 1) / 4, you would get −7/4 (−1.75), which is off by half a unit.',
          'The safe habit is simple: temporarily ignore the minus sign, convert the positive magnitude 2 1/4 into 9/4, and reapply the minus sign at the end to get −9/4.',
        ],
      },
      {
        heading: 'When to Use Each Form',
        paragraphs: [
          'Use mixed numbers whenever a human needs to read or measure a physical quantity—recipes (1 1/2 cups of flour), carpentry lengths (4 3/8 inches), or durations (2 1/2 hours). Use improper fractions whenever you multiply, divide, or substitute values into algebraic equations, where mixed notation can be confused with multiplication.',
          'Our calculator displays both forms side by side whenever a result is greater than 1, so you never have to choose between readable meaning and algebraic precision.',
        ],
      },
    ],
    relatedSlugs: [
      'how-to-multiply-and-divide-fractions',
      'simplifying-fractions-explained',
      'fractions-in-cooking-and-measurements',
    ],
  },
  {
    slug: 'how-to-convert-decimals-to-fractions',
    title: 'How to Convert Decimals to Fractions (With Examples)',
    metaTitle: 'How to Convert Decimals to Fractions — Step-by-Step Guide',
    metaDescription:
      'Convert any terminating decimal like 0.75 or 1.375 into a simplified fraction and mixed number using powers of 10 and GCD reduction.',
    category: 'Conversions',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Turn decimals into exact reduced fractions in three simple steps, learn how place value sets the denominator, and memorize handy benchmarks.',
    calculatorMode: 'decimal',
    calculatorLabel: 'Convert any decimal to a fraction',
    intro: [
      'Decimals and fractions are two languages describing the exact same numbers. Because decimals run on base 10, every terminating decimal is already a fraction hiding in plain sight: the first digit after the decimal point counts tenths, the second counts hundredths, the third counts thousandths, and so on.',
      'Once you read a decimal aloud by its place value, writing it as a fraction and reducing it to lowest terms takes only a moment.',
    ],
    sections: [
      {
        heading: 'The Three-Step Conversion Method',
        paragraphs: [
          'Any terminating decimal converts cleanly using a single universal formula:',
        ],
        bulletPoints: [
          'Count how many digits sit to the right of the decimal point (call that count n).',
          'Remove the decimal point to form the numerator, and place 10ⁿ (a 1 followed by n zeros) in the denominator.',
          'Simplify the fraction by dividing numerator and denominator by their greatest common divisor (GCD). If the result is improper, convert to a mixed number.',
        ],
        example: {
          title: 'Worked Example: Convert 0.75 to a Fraction',
          problem: 'Express 0.75 as a simplified fraction.',
          steps: [
            '0.75 has 2 digits after the decimal point, so use denominator 10² = 100.',
            'Write the unreduced fraction: 75/100.',
            'Find GCD(75, 100) = 25.',
            'Divide top and bottom by 25: (75 ÷ 25) / (100 ÷ 25) = 3/4.',
          ],
          answer: '0.75 = 3/4 (75%)',
        },
      },
      {
        heading: 'Decimals Greater Than 1',
        paragraphs: [
          'When a decimal has a non-zero integer part—like 1.375—you can either treat the entire number as a numerator over 10ⁿ (1,375/1,000) or keep the whole number aside and convert only the fractional tail (0.375 = 375/1,000). Both lead to the exact same value.',
          'Notice a helpful shortcut when simplifying powers of 10: because 10 only has prime factors 2 and 5, you only ever need to test divisibility by 2 and 5! No fraction over 10, 100, or 1,000 will ever reduce by 3, 7, or 11.',
        ],
        example: {
          title: 'Worked Example: Convert 1.375 to a Fraction',
          problem: 'Rewrite 1.375 as both an improper fraction and a mixed number.',
          steps: [
            '1.375 has 3 decimal places, so write 1,375/1,000.',
            'Both numbers divide by 125 (5³).',
            'Divide top and bottom by 125: (1,375 ÷ 125) / (1,000 ÷ 125) = 11/8.',
            'As a mixed number: 11 ÷ 8 = 1 remainder 3, so 1 3/8.',
          ],
          answer: '1.375 = 11/8 = 1 3/8',
        },
      },
      {
        heading: 'Common Terminating Decimal Benchmarks',
        paragraphs: [
          'Knowing a handful of benchmark conversions by heart speeds up mental math, shopping discounts, and measuring tasks:',
        ],
        bulletPoints: [
          '0.5 = 1/2   ·   0.25 = 1/4   ·   0.75 = 3/4',
          '0.2 = 1/5   ·   0.4 = 2/5   ·   0.6 = 3/5   ·   0.8 = 4/5',
          '0.125 = 1/8   ·   0.375 = 3/8   ·   0.625 = 5/8   ·   0.875 = 7/8',
          '0.05 = 1/20   ·   0.04 = 1/25   ·   0.01 = 1/100',
        ],
      },
      {
        heading: 'A Quick Note on Repeating Decimals',
        paragraphs: [
          'Repeating decimals such as 0.333… (1/3) or 0.666… (2/3) cannot be written over a finite power of 10 because the digits never end. Instead, mathematicians place repeating blocks over nines: a single repeating digit r corresponds to r/9 (so 0.333… = 3/9 = 1/3), and a two-digit repeating block ab corresponds to ab/99. For any terminating decimal up to 10 places, our Decimal to Fraction converter computes the exact reduced fraction instantaneously.',
        ],
      },
    ],
    relatedSlugs: [
      'simplifying-fractions-explained',
      'comparing-fractions-which-is-bigger',
      'equivalent-fractions-explained',
    ],
  },
];
