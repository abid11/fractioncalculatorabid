import type { BlogArticle } from './articleTypes';

export const ARTICLES_PART_2: BlogArticle[] = [
  {
    slug: 'comparing-fractions-which-is-bigger',
    title: 'Comparing Fractions: Four Reliable Ways to Tell Which Is Bigger',
    metaTitle: 'Comparing Fractions — Which Is Bigger? 4 Easy Methods',
    metaDescription:
      'Compare any two fractions accurately using common denominators, cross-multiplication, benchmark fractions, or decimal conversion.',
    category: 'Core Concepts',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readTime: '6 min read',
    excerpt:
      'Stop guessing whether 3/5 or 5/8 is larger. Learn four dependable strategies to compare fractions accurately, including negative and mixed numbers.',
    calculatorMode: 'compare',
    calculatorLabel: 'Compare two fractions visually',
    intro: [
      'Comparing whole numbers is effortless because larger digits always sit farther right on the number line. Fractions complicate intuition because two numbers work together—the numerator counts how many pieces you have, while the denominator controls how large each piece is. That is why 1/3 is actually smaller than 1/2 even though 3 is larger than 2.',
      'Thankfully, you do not have to guess. Depending on the numbers in front of you, one of four reliable methods will show immediately which fraction is larger and by how much.',
    ],
    sections: [
      {
        heading: 'Method 1: Common Denominators (Exact and Best for Difference)',
        paragraphs: [
          'Rewriting both fractions with their least common denominator puts them on the exact same ruler. Once the bottom numbers match, the fraction with the larger numerator is larger—and subtracting those numerators immediately tells you the exact gap between them.',
        ],
        example: {
          title: 'Worked Example: Compare 3/5 and 5/8',
          problem: 'Determine which fraction is greater, 3/5 or 5/8, and find their difference.',
          steps: [
            'The least common multiple of 5 and 8 is 40.',
            'Convert 3/5 to fortieths: (3 × 8) / (5 × 8) = 24/40.',
            'Convert 5/8 to fortieths: (5 × 5) / (8 × 5) = 25/40.',
            'Compare the numerators: 24 is less than 25, so 3/5 < 5/8.',
            'Subtract to find the exact difference: 25/40 − 24/40 = 1/40.',
          ],
          answer: '5/8 is greater than 3/5 by 1/40 (0.025).',
        },
      },
      {
        heading: 'Method 2: Cross-Multiplication (Fastest for Two Fractions)',
        paragraphs: [
          'When you only need to know which of two positive fractions is greater—not their exact difference—cross-multiplication avoids writing out multiples. Multiply the left numerator by the right denominator and write the product on the left. Multiply the right numerator by the left denominator and write the product on the right. Whichever side has the larger product holds the larger fraction.',
          'For 3/5 versus 5/8: left product is 3 × 8 = 24, and right product is 5 × 5 = 25. Since 24 < 25, we conclude 3/5 < 5/8 in two seconds flat. Notice why this works: cross-multiplying simply computes the scaled numerators over the common denominator (5 × 8 = 40) without bothering to write 40 underneath. Always keep denominators positive when cross-multiplying negative fractions so the inequality sign never reverses accidentally.',
        ],
      },
      {
        heading: 'Method 3: Benchmark Fractions (Great for Mental Math)',
        paragraphs: [
          'Comparing both fractions against a simple landmark like 0, 1/2, or 1 often settles the question instantly without a single multiplication. Take 4/9 versus 5/8. Half of 9 is 4.5, so 4/9 sits slightly below 1/2. Half of 8 is 4, so 5/8 sits cleanly above 1/2. Therefore 5/8 must be greater than 4/9.',
          'The same benchmark logic works near 1: compare 7/8 and 9/10. Each is missing just one piece from a whole—1/8 and 1/10 respectively. Since tenths are smaller than eighths, 9/10 is missing less, making 9/10 the larger fraction.',
        ],
      },
      {
        heading: 'Method 4: Decimal Conversion and Visual Bars',
        paragraphs: [
          'When ordering a list of four or five fractions at once, converting each fraction to a decimal by dividing numerator by denominator puts every item in plain base-10 order: 3/5 = 0.60 and 5/8 = 0.625, so 5/8 wins cleanly. Our Compare tool pairs common denominators, cross-multiplication checks, and stacked fraction bars aligned to the same whole unit so you can verify both symbolically and visually.',
        ],
      },
    ],
    relatedSlugs: [
      'equivalent-fractions-explained',
      'how-to-convert-decimals-to-fractions',
      'common-fraction-mistakes',
    ],
  },
  {
    slug: 'fractions-in-cooking-and-measurements',
    title: 'Fractions in Cooking and Measurements: Practical Scaling Guide',
    metaTitle: 'Fractions in Cooking & Measurements — Halving & Doubling Recipes',
    metaDescription:
      'Learn practical fraction math for baking, doubling or halving recipes, converting kitchen measures, and reading tape measure fractions.',
    category: 'Practical Math',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readTime: '6 min read',
    excerpt:
      'How to halve 3/4 cup, triple 1 1/3 tablespoons, combine partial dry ingredients, and read inch fractions accurately on a tape measure.',
    calculatorMode: 'calculate',
    calculatorLabel: 'Scale a recipe fraction in the calculator',
    intro: [
      'Few places test fraction skills more frequently than a busy kitchen or workbench. Recipes rarely ask for neat whole integers—they call for 3/4 cup of sugar, 1 1/2 teaspoons of baking powder, or 2/3 cup of milk. Scaling that recipe up for guests or cutting it in half for two people is pure fraction multiplication.',
      'Likewise, imperial tape measures split every inch into halves, quarters, eighths, and sixteenths. Knowing how to add, subtract, and halve those fractions saves wasted ingredients, mis-cut boards, and frustrating guesswork.',
    ],
    sections: [
      {
        heading: 'Halving and Doubling Common Recipe Fractions',
        paragraphs: [
          'To halve any fraction quickly, either divide an even numerator by 2 or—if the numerator is odd—simply double the denominator! Halving 3/4 cup does not require decimals: double the bottom number to get 3/8 cup. Since most home measuring cup sets jump from 1/4 to 1/3 to 1/2, knowing that 3/8 cup equals 1/4 cup plus 2 tablespoons (since 1 cup = 16 tbsp, 1/8 cup = 2 tbsp) keeps baking exact.',
          'To double a fraction, multiply only the numerator by 2 (or halve an even denominator). Doubling 3/4 cup gives 6/4 = 3/2 = 1 1/2 cups. Doubling 2/3 cup gives 4/3 = 1 1/3 cups. Always simplify back to a mixed number so you scoop with the largest measuring cup available instead of refilling a tiny scoop six times.',
        ],
        example: {
          title: 'Worked Example: Scaling a Recipe to 1.5× (Three-Halves)',
          problem: 'A recipe calls for 1 1/3 cups of flour. How much do you need for 1 1/2 batches?',
          steps: [
            'Convert both mixed numbers to improper fractions: 1 1/3 = 4/3 and 1 1/2 = 3/2.',
            'Multiply straight across: (4 × 3) / (3 × 2) = 12/6.',
            'Simplify: 12 ÷ 6 = 2.',
          ],
          answer: '1 1/3 × 1 1/2 = 2 exact cups of flour.',
        },
      },
      {
        heading: 'Handy Kitchen Volume Equivalents',
        paragraphs: [
          'When you encounter awkward fractions like 1/8 cup or 1/3 tablespoon, switching units turns hard fractions into clean scoops:',
        ],
        bulletPoints: [
          '1 cup = 16 tablespoons = 48 teaspoons.',
          '1/2 cup = 8 tablespoons · 1/4 cup = 4 tablespoons · 1/8 cup = 2 tablespoons.',
          '3/4 cup = 12 tablespoons · 2/3 cup = 10 tablespoons + 2 teaspoons.',
          '1/3 cup = 5 tablespoons + 1 teaspoon.',
          '1 tablespoon = 3 teaspoons (so half a tablespoon is 1 1/2 teaspoons).',
        ],
      },
      {
        heading: 'Reading and Adding Fractions on an Inch Tape Measure',
        paragraphs: [
          'Standard imperial rulers and tape measures divide each inch by powers of 2: 2 halves, 4 quarters, 8 eighths, and 16 sixteenths. Notice that the tick marks step down in height—the longest line inside an inch marks 1/2, the next marks 1/4 and 3/4, the next marks odd eighths (1/8, 3/8, 5/8, 7/8), and the shortest marks odd sixteenths.',
          'When combining two lumber measurements such as 14 3/8 in and 7 15/16 in, convert 3/8 to 6/16 so both match the finest mark on the tape. Add the fractional parts (6/16 + 15/16 = 21/16 = 1 5/16), carry the extra 1 inch to the whole numbers (14 + 7 + 1 = 22), and read off 22 5/16 inches. Using our fraction calculator with mixed numbers lets you double-check cut lists before making a single saw cut.',
        ],
      },
    ],
    relatedSlugs: [
      'mixed-numbers-and-improper-fractions',
      'how-to-multiply-and-divide-fractions',
      'how-to-add-fractions-with-different-denominators',
    ],
  },
  {
    slug: 'equivalent-fractions-explained',
    title: 'Equivalent Fractions Explained: Same Value, Different Form',
    metaTitle: 'Equivalent Fractions Explained — Visual Guide & Examples',
    metaDescription:
      'Learn what equivalent fractions are, how scaling numerator and denominator preserves value, and how to test equivalence cleanly.',
    category: 'Core Concepts',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'Why 1/2, 2/4, 3/6, and 50/100 all name the exact same point on the number line, and how scaling powers every fraction operation.',
    calculatorMode: 'compare',
    calculatorLabel: 'Check if two fractions are equivalent',
    intro: [
      'If you slice a bar into 2 equal pieces and shade 1, you cover half the bar. Slice that exact same bar into 6 equal pieces and shade 3, and you cover the identical half. The fractions 1/2 and 3/6 look different on paper, yet they sit on the exact same spot on the number line. We call them equivalent fractions.',
      'Understanding equivalence is the hidden foundation behind nearly every rule in fraction arithmetic. Finding a common denominator scales fractions upward into equivalent forms; simplifying reduces fractions downward into equivalent forms; even percentages are simply equivalent fractions written over 100.',
    ],
    sections: [
      {
        heading: 'The Golden Rule of Multiplying by 1',
        paragraphs: [
          'Multiplying any number by 1 leaves its value untouched. Any non-zero integer divided by itself—2/2, 3/3, 5/5, 12/12—equals 1. Therefore, multiplying both the numerator and denominator of a fraction by the exact same non-zero integer multiplies the whole fraction by 1, producing a brand-new appearance with the exact same value.',
          'The critical mistake to avoid is adding or subtracting the same number from top and bottom. Adding 1 to top and bottom of 1/2 turns it into 2/3—which is definitely not equivalent (0.667 ≠ 0.5). Only multiplication and division preserve equivalence.',
        ],
        example: {
          title: 'Worked Example: Generate Equivalent Fractions for 3/4',
          problem: 'Find three fractions equivalent to 3/4, including one with denominator 20.',
          steps: [
            'Multiply top and bottom by 2: (3 × 2) / (4 × 2) = 6/8.',
            'Multiply top and bottom by 3: (3 × 3) / (4 × 3) = 9/12.',
            'To reach denominator 20, notice 4 × 5 = 20, so multiply top and bottom by 5: (3 × 5) / (4 × 5) = 15/20.',
            'Bonus percentage check: multiply by 25/25 to get 75/100, which equals 75%.',
          ],
          answer: '3/4 = 6/8 = 9/12 = 15/20 = 75/100',
        },
      },
      {
        heading: 'Three Fast Ways to Test Whether Two Fractions Are Equivalent',
        paragraphs: [
          'Suppose you need to confirm whether 6/9 and 10/15 represent the exact same quantity. Try any of these three checks:',
        ],
        bulletPoints: [
          'Simplify both to lowest terms: 6/9 reduces to 2/3 (divide by 3), and 10/15 reduces to 2/3 (divide by 5). Matching reduced forms prove equivalence.',
          'Cross-multiply: compute 6 × 15 = 90 and 9 × 10 = 90. Equal cross products guarantee equivalence.',
          'Compare decimals: both 6 ÷ 9 and 10 ÷ 15 equal 0.666667…. (Be careful with rounded repeating decimals; cross-multiplying is always exact.)',
        ],
      },
      {
        heading: 'Equivalence in Proportions and Ratios',
        paragraphs: [
          'Equivalent fractions directly power ratio and proportion problems in science, scaling maps, and finance. If a car travels 3 miles every 4 minutes, how far does it go in 20 minutes at the same steady speed? Writing the equivalent fraction 3/4 = ?/20 gives 15/20, so the answer is 15 miles. Whenever two fractions are equal, the missing term falls out immediately from scaling by the same factor.',
          'The same idea helps you compare unit prices at the grocery store or adjust map scales without reaching for a spreadsheet. If two bags of rice contain 2/3 kg and 4/6 kg respectively, equivalence tells you immediately that both bags hold the exact same weight—only the denominator used to describe the fraction changed. Always look for the simplest equivalent form when reporting final answers so readers can picture the quantity right away.',
          'Try entering 2/3 and 4/6 in our Compare tool to see equal visual fraction bars lined up pixel for pixel on the same whole scale.',
        ],
      },
    ],
    relatedSlugs: [
      'simplifying-fractions-explained',
      'comparing-fractions-which-is-bigger',
      'how-to-add-fractions-with-different-denominators',
    ],
  },
  {
    slug: 'subtracting-fractions-step-by-step',
    title: 'Subtracting Fractions Step by Step (Including Borrowing)',
    metaTitle: 'Subtracting Fractions Step by Step — LCD & Borrowing Guide',
    metaDescription:
      'Learn how to subtract fractions with like or unlike denominators, borrow from whole numbers in mixed subtraction, and simplify cleanly.',
    category: 'Operations',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readTime: '6 min read',
    excerpt:
      'Master fraction subtraction from basic unlike denominators to regrouping mixed numbers and handling negative results without sign errors.',
    calculatorMode: 'calculate',
    calculatorLabel: 'Try subtracting fractions step by step',
    intro: [
      'Subtracting fractions follows the exact same blueprint as adding fractions: align the denominators first, subtract across the numerators, keep the common denominator untouched, and reduce to lowest terms. Where people actually get tripped up is subtracting mixed numbers when the first fraction is smaller than the second.',
      'In this guide, we walk through both standard subtraction and mixed-number regrouping (borrowing), plus a quick alternative that eliminates borrowing altogether.',
    ],
    sections: [
      {
        heading: 'Subtracting Fractions with Different Denominators',
        paragraphs: [
          'Start by locating the least common denominator (LCD), just as you do in addition. Convert each fraction to an equivalent fraction over that LCD, subtract the second numerator from the first, and simplify using the greatest common divisor (GCD).',
        ],
        example: {
          title: 'Worked Example: 3/4 − 1/6',
          problem: 'Subtract 1/6 from 3/4 and simplify the difference.',
          steps: [
            'Multiples of 4: 4, 8, 12. Multiples of 6: 6, 12. So LCD = 12.',
            'Convert 3/4 to twelfths: (3 × 3) / (4 × 3) = 9/12.',
            'Convert 1/6 to twelfths: (1 × 2) / (6 × 2) = 2/12.',
            'Subtract numerators: (9 − 2) / 12 = 7/12.',
            'Since GCD(7, 12) = 1, 7/12 is already simplified.',
          ],
          answer: '3/4 − 1/6 = 7/12 (about 0.5833)',
        },
      },
      {
        heading: 'Subtracting Mixed Numbers Using Borrowing (Regrouping)',
        paragraphs: [
          'Imagine solving 4 1/4 − 1 3/4. You cannot take 3/4 away from 1/4 without dipping below zero on the fractional side. The borrowing fix mirrors ordinary column subtraction: take 1 whole unit away from the 4 (leaving 3 wholes), rewrite that borrowed 1 as 4/4, and add it to the existing 1/4 to make 5/4.',
          'Now 4 1/4 has become 3 5/4—the exact same value, written in a friendlier form. Subtract the wholes (3 − 1 = 2) and subtract the fractions (5/4 − 3/4 = 2/4 = 1/2) to arrive at 2 1/2.',
        ],
        example: {
          title: 'Worked Example: 3 1/6 − 1 1/2 (Via Improper Fractions)',
          problem: 'Subtract 1 1/2 from 3 1/6 without worrying about borrowing.',
          steps: [
            'Convert both to improper fractions: 3 1/6 = 19/6 and 1 1/2 = 3/2.',
            'Find LCD(6, 2) = 6, so rewrite 3/2 as 9/6.',
            'Subtract numerators: (19 − 9) / 6 = 10/6.',
            'Simplify using GCD(10, 6) = 2: 10/6 = 5/3.',
            'Convert to a mixed number: 5 ÷ 3 = 1 remainder 2, giving 1 2/3.',
          ],
          answer: '3 1/6 − 1 1/2 = 5/3 = 1 2/3',
        },
      },
      {
        heading: 'Subtracting a Larger Fraction from a Smaller One',
        paragraphs: [
          'If you compute 1/3 − 1/2, the scaled expression is 2/6 − 3/6 = −1/6. Negative answers are completely valid—they simply mean the result sits to the left of zero on the number line. Notice that swapping the operands changes only the sign of the difference: 1/2 − 1/3 = +1/6, while 1/3 − 1/2 = −1/6.',
          'Watch carefully when subtracting a negative fraction as well. Subtracting a negative reverses into addition: 3/4 − (−1/4) becomes 3/4 + 1/4 = 4/4 = 1. Rewriting double negatives explicitly before combining numerators prevents subtle sign errors on multi-step algebra problems and word problems involving temperature drops, elevation changes, or bank account balances.',
          'Always verify subtraction with addition! Adding your answer back to the number you subtracted should reconstruct the starting fraction: 7/12 + 1/6 = 7/12 + 2/12 = 9/12 = 3/4. That 5-second reverse check catches virtually every arithmetic slip.',
        ],
      },
    ],
    relatedSlugs: [
      'how-to-add-fractions-with-different-denominators',
      'mixed-numbers-and-improper-fractions',
      'common-fraction-mistakes',
    ],
  },
  {
    slug: 'common-fraction-mistakes',
    title: '7 Common Fraction Mistakes (and How to Avoid Every One)',
    metaTitle: '7 Common Fraction Mistakes & How to Fix Them',
    metaDescription:
      'Identify the seven most frequent errors when adding, subtracting, multiplying, dividing, and simplifying fractions, with clear fixes.',
    category: 'Practical Math',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    readTime: '6 min read',
    excerpt:
      'From adding denominators straight across to misreading negative mixed numbers, learn to spot and fix the errors that cost points.',
    calculatorMode: 'calculate',
    calculatorLabel: 'Double-check your work in the calculator',
    intro: [
      'Most errors with fractions are not random calculation slips—they come from a short list of predictable rule mix-ups. Blending the rules of addition with multiplication, forgetting to invert the right fraction during division, or cancelling digits instead of factors accounts for the vast majority of mistakes in exams and everyday math alike.',
      'Reviewing these seven classic traps—and adopting one quick sanity check for each—makes your fraction work dramatically more accurate.',
    ],
    sections: [
      {
        heading: 'Mistake 1: Adding or Subtracting Denominators Straight Across',
        paragraphs: [
          'Wrong: 1/2 + 1/3 = 2/5. Fix: Only multiplication goes straight across. Addition and subtraction require matching denominators first (LCD = 6), giving 3/6 + 2/6 = 5/6. Quick check: 1/2 is 0.5, so adding a positive number can never drop the answer to 0.4.',
        ],
      },
      {
        heading: 'Mistake 2: Flipping the First Fraction When Dividing',
        paragraphs: [
          'Wrong: 1/2 ÷ 1/4 = 2/1 × 1/4 = 1/2. Fix: Keep the first fraction untouched, switch ÷ to ×, and flip ONLY the second fraction (the divisor): 1/2 × 4/1 = 4/2 = 2. Quick check: ask "how many quarters fit inside a half?" Two quarters fit inside a half, so the answer must be 2.',
        ],
      },
      {
        heading: 'Mistake 3: Multiplying Mixed Numbers Piece by Piece',
        paragraphs: [
          'Wrong: 2 1/2 × 2 1/2 = 4 1/4. Fix: Just like expanding (2 + 1/2)(2 + 1/2) in algebra, piece-by-piece multiplication misses the two middle terms (2 × 1/2 + 2 × 1/2 = 2). Convert to improper fractions first: 5/2 × 5/2 = 25/4 = 6 1/4. Notice how 2.5 × 2.5 = 6.25 confirms the fix instantly.',
        ],
      },
      {
        heading: 'Mistake 4: Canceling Digits Instead of Common Factors',
        paragraphs: [
          'Wrong: crossing out the 6s in 16/64 to get 1/4—wait, 16/64 actually happens to equal 1/4 by coincidence, whereas crossing out 2s in 12/25 falsely claims 12/25 = 1/5! Fix: You may only cancel factors that multiply the entire numerator and entire denominator. Simplify by dividing both numbers by their GCD.',
        ],
      },
      {
        heading: 'Mistake 5: Forgetting the Sign Scope on Negative Mixed Numbers',
        paragraphs: [
          'Wrong: rewriting −2 1/4 as (−2 × 4 + 1)/4 = −7/4. Fix: The minus sign belongs to the whole mixed value, so −2 1/4 = −(2 + 1/4) = −9/4. Always convert the positive part first, then reapply the negative sign.',
        ],
      },
      {
        heading: 'Mistake 6: Adding an Integer to Top and Bottom When Scaling',
        paragraphs: [
          'Wrong: claiming 3/5 = 4/6 because you added 1 to both numbers. Fix: Adding the same constant shifts the ratio (0.60 ≠ 0.67). Only multiplying or dividing both numerator and denominator by the same non-zero number keeps fractions equivalent.',
        ],
      },
      {
        heading: 'Mistake 7: Leaving Results Unsimplified or Dividing by Zero',
        paragraphs: [
          'Stopping at 6/8 instead of 3/4 loses precision and clarity on most grading rubrics, and accidentally writing a denominator of 0 creates an undefined expression. Make two final habits automatic after every calculation: reduce by the GCD, and estimate the decimal size to verify the answer looks sensible.',
        ],
        example: {
          title: 'Quick Sanity-Check Example: 2 1/4 × 2/3',
          problem: 'Estimate before calculating so you immediately catch errors.',
          steps: [
            '2 1/4 is slightly more than 2, and 2/3 is roughly 0.67.',
            'Estimate: 2 × 0.67 ≈ 1.33, so expect an exact answer a little above 1.33.',
            'Exact math: 9/4 × 2/3 = 18/12 = 3/2 = 1 1/2 = 1.5.',
            'Since 1.5 sits right above 1.33, the result passes the sanity check.',
          ],
          answer: 'Exact result: 1 1/2 (1.5), confirmed by estimation.',
        },
      },
    ],
    relatedSlugs: [
      'how-to-add-fractions-with-different-denominators',
      'how-to-multiply-and-divide-fractions',
      'simplifying-fractions-explained',
    ],
  },
];
