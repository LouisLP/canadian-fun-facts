import { commonsCredit, defineSet, webCredit } from '../../schema'
import balderdash1984BoxImg from './balderdash-1984-box.webp'
import balderdashGameImg from './balderdash-game.webp'
import monopoly1982TokensImg from './monopoly-1982-tokens.webp'
import monopolyCanada2010BoardImg from './monopoly-canada-2010-board.webp'
import reaganTrivialPursuitImg from './reagan-trivial-pursuit.webp'
import trivialPursuitBoardImg from './trivial-pursuit-board.webp'
import trivialPursuitWedgesImg from './trivial-pursuit-wedges.webp'
import yahtzeeBoxImg from './yahtzee-box.webp'
import yahtzeeScorecardsImg from './yahtzee-scorecards.webp'

export default defineSet({
  slug: 'game-night',
  date: '2026-11-30',
  title: 'Game Night: Board Certified',
  topic: 'inventions',
  // Last one sits on top of the title-panel fan.
  covers: [yahtzeeScorecardsImg, monopoly1982TokensImg, trivialPursuitWedgesImg],
  slides: [
    {
      heading: 'A Trivial Matter',
      facts: [
        '**Trivial Pursuit** was dreamed up in Montreal in **1979** by two journalists, after one of them bought his sixth Scrabble set.',
        'Launched with **$40,000** from 32 friends and family; it has since sold over **100 million** copies.',
        'A trivia author sued for **$300 million** after his planted fake answer (Columbo\'s first name, "Philip") turned up in the game; he lost.',
      ],
      images: [
        {
          src: trivialPursuitWedgesImg,
          alt: 'A Trivial Pursuit playing piece filled with six coloured wedges: blue, pink, orange, yellow, green and brown',
          credit: commonsCredit('Gaetan Lee', 'CC BY 2.0'),
        },
        {
          src: reaganTrivialPursuitImg,
          alt: 'President Ronald Reagan standing in the aisle of Air Force One in 1985, watching staff play Trivial Pursuit at a table',
          credit: commonsCredit('White House Photographic Office', 'Public domain'),
        },
        {
          src: trivialPursuitBoardImg,
          alt: 'A Trivial Pursuit board on a table, its wheel of coloured spaces with playing pieces at the hub',
          credit: commonsCredit('Pratyeka', 'CC BY-SA 4.0'),
        },
      ],
    },
    {
      heading: 'Location, Location, Chatham-Kent',
      facts: [
        'In the 2010 Canadian **Monopoly**, small-town **Chatham-Kent**, Ontario, took Boardwalk after over a million online votes.',
        'Vancouver, where I grew up, landed on the cheap **light blues** with Toronto and Ottawa; even **Chilliwack** got a pricier square.',
        'The 1982 edition added a **beaver** token and put a Mountie on Go to Jail.',
      ],
      images: [
        {
          src: monopolyCanada2010BoardImg,
          alt: 'The lower half of the 2010 Monopoly Canada board: Ottawa, Toronto and Vancouver on light blue, Beauceville and Banff on brown, Chatham-Kent and Saint-Jean-sur-Richelieu on dark blue',
          credit: webCredit('Hasbro, via Toronto Life'),
        },
        {
          src: monopoly1982TokensImg,
          alt: 'Pewter tokens from the 1982 Canadian Monopoly set, including a beaver, a battleship, a race car and a top hat, beside two red dice',
          credit: webCredit('eBay'),
        },
      ],
    },
    {
      heading: 'Pure Balderdash',
      facts: [
        '**Balderdash**: invent a definition for an obscure word and bluff everyone into picking yours; the 1984 box promised **Laugh, Learn and Lie**.',
        'Made in Toronto by actress Laura Robinson and ad copywriter Paul Toyne; over **15 million** copies sold.',
      ],
      images: [
        {
          src: balderdash1984BoxImg,
          alt: 'The purple original Balderdash box, labelled "the hilarious bluffing game" with a "Laugh Learn and Lie" badge',
          credit: webCredit('eBay'),
        },
        {
          src: balderdashGameImg,
          alt: 'A newer edition of Balderdash laid out on a wooden table: box, card deck, rules and a winding purple board',
          credit: commonsCredit('Harrison Keely', 'CC BY 4.0'),
        },
      ],
    },
    {
      kind: 'quiz',
      question: 'A Canadian couple invented Yahtzee. What did they get for the rights?',
      choices: ['A million dollars', 'A new yacht', '1,000 free sets', 'Royalties for life'],
      answer: '1,000 free sets',
      facts: [
        'They called it **The Yacht Game**, after where they played it; an American toy maker renamed it **Yahtzee** in 1956.',
        'The couple has never been publicly named.',
      ],
      images: [
        {
          src: yahtzeeScorecardsImg,
          alt: 'A Yahtzee game in progress: five dice, a red shaker cup and a hand filling in a scorecard beside the box',
          credit: commonsCredit('Virginia State Parks', 'CC BY 2.0'),
        },
        {
          src: yahtzeeBoxImg,
          alt: 'An open 1980s Original Yahtzee box with dice, a shaker cup, pencils, scorepad and instructions',
          credit: commonsCredit('Nema Evin', 'CC BY-SA 4.0'),
        },
      ],
    },
  ],
})
