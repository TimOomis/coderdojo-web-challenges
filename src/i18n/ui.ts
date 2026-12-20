// All short texts on the site, in Dutch (default) and English.
// Every key must exist in both languages. Longer texts (challenge stories) live in
// src/content/challenges/<nr-name>/{nl,en}.md instead.

export const languages = {
  nl: 'Nederlands',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'nl';

export const ui = {
  nl: {
    'site.name': 'CoderDojo Tilburg Web Challenges',
    'site.description': 'Kijk onder de motorkap van websites: HTML, CSS, JavaScript en de DevTools, met de challenges van CoderDojo Tilburg.',
    'og.image-alt': 'Een code-editor met de titel Web Challenges: kijk onder de motorkap van websites met CoderDojo Tilburg.',
    'nav.label': 'Hoofdmenu',
    'nav.main-site': 'code013.nl',
    'theme.toggle': 'Wissel tussen licht en donker',
    'lang.switch': 'English',
    'lang.switch-label': 'Bekijk deze pagina in het Engels',
    'banner.title': 'Kun jij alle challenges kraken?',
    'banner.lead':
      'Elke challenge verstopt een antwoord in de pagina: in de HTML, de CSS of de JavaScript. Met de paarse DevTools-knop rechtsonder kijk je onder de motorkap.',
    'banner.start': 'Begin met challenge 1',
    'overview.title': 'Alle challenges',
    'overview.intro': 'Begin bij level 1 en werk je omhoog. Het vakje met de rand is je volgende challenge. Wil je iets moeilijkers? Je mag ook vooruit springen.',
    'level.heading': 'Level {n}',
    'level.1': 'Kijken en klikken',
    'level.2': 'De pagina veranderen',
    'level.3': 'De Console en de bestanden van de pagina',
    'level.4': 'Zelf dingen vinden',
    'level.5': 'Voor echte experts',
    'finale.label': 'Finale',
    'finale.title': 'De grote finale',
    'finale.lead': 'Alles wat je in de levels hebt geleerd, komt hier samen. Kom jij uit de escape room?',
    'progress.solved': 'opgelost',
    'progress.of': 'van',
    'tile.open': 'Start',
    'tile.next': 'Volgende',
    'tile.solved': 'Opgelost ✓',
    'tile.locked': 'Op slot',
    'tile.opens': 'Opent {date}',
    'difficulty.label': 'Moeilijkheid',
    'difficulty.1': 'Starter',
    'difficulty.2': 'Makkelijk',
    'difficulty.3': 'Gemiddeld',
    'difficulty.4': 'Pittig',
    'difficulty.5': 'Expert',
    'challenge.number': 'Challenge',
    'challenge.hints': 'Hulp nodig?',
    'challenge.hint': 'Hint',
    'challenge.hints.intro': 'Kom je er niet uit? Blijf proberen, dan gaan de hints vanzelf open.',
    'hint.locked': '🔒 nog op slot',
    'challenge.opens.title': 'Nog even geduld!',
    'challenge.opens.text': 'Deze challenge gaat open op {date}. Kom dan terug!',
    'challenge.nav': 'Andere challenges',
    'challenge.previous': '← Vorige',
    'challenge.next': 'Volgende →',
    'challenge.overview': 'Alle challenges',
    'season.label': 'Kies een thema',
    'season.auto': 'Automatisch (op datum)',
    'season.none': 'Standaard',
    'season.sinterklaas': 'Sinterklaas',
    'season.kerst': 'Kerst',
    'season.carnaval': 'Carnaval',
    'season.koningsdag': 'Koningsdag',
    'answer.label': 'Jouw antwoord',
    'answer.placeholder': 'Typ hier je antwoord',
    'answer.button': 'Controleer',
    'answer.correct': 'Goed zo! Je hebt deze challenge gekraakt. 🎉',
    'answer.wrong': 'Helaas, dat is niet goed. Probeer het nog eens!',
    'cta.title': 'Wil jij ook leren programmeren?',
    'cta.text': 'Meld je aan door op de knop te klikken.',
    'cta.button': 'Aanmelden',
    'footer.copyright': 'Copyright © CoderDojo Tilburg',
    'footer.made-by': 'Gemaakt door de mentoren van CoderDojo Tilburg',
    'footer.devtools': 'DevTools-paneel:',
    // The DevTools panel (public/js/devtools.js and devtools-edit.js)
    'devtools.open': 'Open de DevTools',
    'devtools.edit.attribute': 'Verander het attribuut. Enter = opslaan, Escape = stoppen.',
    'devtools.edit.button': 'Bewerk',
    'devtools.edit.html': 'Bewerk als HTML',
    'devtools.edit.apply': 'Opslaan',
    'devtools.edit.cancel': 'Stoppen',
    'devtools.edit.pick': 'Kies eerst een element in de Elements-tab, bijvoorbeeld met het pijltje.',
    'devtools.edit.error': 'Dat is geen geldig attribuut. Probeer bijvoorbeeld: class="groot"',
    'devtools.edit.error-one': 'Dat lukt niet: zorg dat er precies één element in het vak staat.',
    'devtools.intro.title': 'Welkom bij de DevTools!',
    'devtools.intro.lead':
      'Met de DevTools kijk je onder de motorkap van een website: je ziet de HTML, de CSS en de JavaScript die de pagina gebruikt.',
    'devtools.intro.safe':
      'Alles wat je hier verandert, gebeurt alleen op jouw computer. Laad je de pagina opnieuw, dan is alles weer zoals het was. Je kunt dus niets kapotmaken!',
    'devtools.intro.tabs': 'Bovenin staan de tabbladen. Op deze pagina zijn dat:',
    'devtools.intro.tab.console': 'berichten van de JavaScript op de pagina. Onderaan kun je ook zelf JavaScript typen.',
    'devtools.intro.tab.elements': 'de HTML van de pagina. Klik op het pijltje en dan op iets in de pagina om het te vinden.',
    'devtools.intro.tab.sources': 'de bestanden van de pagina, zoals CSS en JavaScript.',
    'devtools.intro.tab.resources': 'wat de pagina bewaart (localStorage en cookies) en welke bestanden ze laadt.',
    'devtools.intro.tab.network': 'alles wat de pagina ophaalt, en wat erin zit.',
    'devtools.intro.tab.info': 'gegevens over je browser en de pagina.',
    'devtools.intro.tab.settings': 'instellingen van dit paneel.',
    'devtools.intro.edit':
      'Iets veranderen? Dubbelklik in Elements op een attribuut of tekst, of kies een element en klik op ✎ Bewerk.',
    'devtools.intro.english': 'De tabbladen hebben Engelse namen, net als in de DevTools van echte browsers.',
    'devtools.intro.close':
      'Klik nog een keer op de paarse DevTools-knop om het paneel te sluiten. Zit de knop in de weg? Sleep hem dan ergens anders heen.',
  },
  en: {
    'site.name': 'CoderDojo Tilburg Web Challenges',
    'site.description': 'Look under the hood of websites: HTML, CSS, JavaScript and the DevTools, with the CoderDojo Tilburg challenges.',
    'og.image-alt': 'A code editor with the title Web Challenges: look under the hood of websites with CoderDojo Tilburg.',
    'nav.label': 'Main menu',
    'nav.main-site': 'code013.nl',
    'theme.toggle': 'Switch between light and dark',
    'lang.switch': 'Nederlands',
    'lang.switch-label': 'View this page in Dutch',
    'banner.title': 'Can you crack all the challenges?',
    'banner.lead':
      'Every challenge hides an answer in the page: in the HTML, the CSS or the JavaScript. The purple DevTools button at the bottom right lets you look under the hood.',
    'banner.start': 'Start with challenge 1',
    'overview.title': 'All challenges',
    'overview.intro': 'Start at level 1 and work your way up. The tile with the border is your next challenge. Want something harder? You can skip ahead too.',
    'level.heading': 'Level {n}',
    'level.1': 'Look and click',
    'level.2': 'Change the page',
    'level.3': 'The Console and the page’s files',
    'level.4': 'Finding things yourself',
    'level.5': 'For real experts',
    'finale.label': 'Finale',
    'finale.title': 'The grand finale',
    'finale.lead': 'Everything you learned in the levels comes together here. Can you escape the room?',
    'progress.solved': 'solved',
    'progress.of': 'of',
    'tile.open': 'Start',
    'tile.next': 'Up next',
    'tile.solved': 'Solved ✓',
    'tile.locked': 'Locked',
    'tile.opens': 'Opens {date}',
    'difficulty.label': 'Difficulty',
    'difficulty.1': 'Starter',
    'difficulty.2': 'Easy',
    'difficulty.3': 'Medium',
    'difficulty.4': 'Tricky',
    'difficulty.5': 'Expert',
    'challenge.number': 'Challenge',
    'challenge.hints': 'Need help?',
    'challenge.hint': 'Hint',
    'challenge.hints.intro': 'Stuck? Keep trying, and the hints will open by themselves.',
    'hint.locked': '🔒 still locked',
    'challenge.opens.title': 'Not open yet!',
    'challenge.opens.text': 'This challenge opens on {date}. Come back then!',
    'challenge.nav': 'Other challenges',
    'challenge.previous': '← Previous',
    'challenge.next': 'Next →',
    'challenge.overview': 'All challenges',
    'season.label': 'Pick a theme',
    'season.auto': 'Automatic (by date)',
    'season.none': 'Standard',
    'season.sinterklaas': 'Sinterklaas',
    'season.kerst': 'Christmas',
    'season.carnaval': 'Carnival',
    'season.koningsdag': "King's Day",
    'answer.label': 'Your answer',
    'answer.placeholder': 'Type your answer here',
    'answer.button': 'Check',
    'answer.correct': 'Well done! You cracked this challenge. 🎉',
    'answer.wrong': "Sorry, that's not right. Try again!",
    'cta.title': 'Do you want to learn to code too?',
    'cta.text': 'Sign up by clicking the button.',
    'cta.button': 'Sign up',
    'footer.copyright': 'Copyright © CoderDojo Tilburg',
    'footer.made-by': 'Made by the CoderDojo Tilburg mentors',
    'footer.devtools': 'DevTools panel:',
    // The DevTools panel (public/js/devtools.js and devtools-edit.js)
    'devtools.open': 'Open the DevTools',
    'devtools.edit.attribute': 'Change the attribute. Enter = save, Escape = stop.',
    'devtools.edit.button': 'Edit',
    'devtools.edit.html': 'Edit as HTML',
    'devtools.edit.apply': 'Save',
    'devtools.edit.cancel': 'Stop',
    'devtools.edit.pick': 'First pick an element in the Elements tab, for example with the arrow.',
    'devtools.edit.error': 'That is not a valid attribute. Try for example: class="big"',
    'devtools.edit.error-one': "That doesn't work: make sure there is exactly one element in the box.",
    'devtools.intro.title': 'Welcome to the DevTools!',
    'devtools.intro.lead':
      'The DevTools let you look under the hood of a website: you see the HTML, the CSS and the JavaScript the page uses.',
    'devtools.intro.safe':
      "Everything you change here only happens on your computer. Reload the page and it's back to how it was. So you can't break anything!",
    'devtools.intro.tabs': 'The tabs are at the top. On this page they are:',
    'devtools.intro.tab.console': 'messages from the JavaScript on the page. At the bottom you can type JavaScript yourself.',
    'devtools.intro.tab.elements': 'the HTML of the page. Click the arrow, then something on the page to find it.',
    'devtools.intro.tab.sources': "the page's files, like CSS and JavaScript.",
    'devtools.intro.tab.resources': 'what the page stores (localStorage and cookies) and which files it loads.',
    'devtools.intro.tab.network': 'everything the page fetches, and what is inside.',
    'devtools.intro.tab.info': 'details about your browser and the page.',
    'devtools.intro.tab.settings': 'settings for this panel.',
    'devtools.intro.edit':
      'Want to change something? In Elements, double-click an attribute or text, or pick an element and click ✎ Edit.',
    'devtools.intro.english': 'The tabs have English names, just like the DevTools in real browsers.',
    'devtools.intro.close':
      "Click the purple DevTools button again to close the panel. Is the button in the way? Drag it somewhere else.",
  },
} as const;

export type UiKey = keyof (typeof ui)[typeof defaultLang];

/** Returns a t('key') function for one language. */
export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** The language of the current page, from Astro.currentLocale. */
export function getLang(locale: string | undefined): Lang {
  return locale && locale in languages ? (locale as Lang) : defaultLang;
}

/** Links used on every site. */
export const links = {
  mainSite: 'https://code013.nl/',
  eruda: 'https://github.com/liriliri/eruda',
  signUp: 'https://coderdojo.com/nl/dojos/6b8e63bd-9546-4d1f-baf1-d3fb29aba75a',
  logo: 'https://code013.nl/content/images/2023/10/Logo-2.png',
  favicon:
    'https://code013.nl/content/images/size/w256h256/format/png/2023/10/CoderDojo-Roundel--light-bg-.svg',
};
