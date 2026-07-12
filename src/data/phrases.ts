export type Phrase = {
  situation: string;
  romaji: string;
  meaning: string;
};

export const PHRASES: Phrase[] = [
  { situation: "Hello / good afternoon", romaji: "Konnichiwa", meaning: "Hello" },
  { situation: "Good evening", romaji: "Konbanwa", meaning: "Good evening" },
  { situation: "Goodbye", romaji: "Sayounara", meaning: "Goodbye" },
  { situation: "Yes", romaji: "Hai", meaning: "Yes" },
  { situation: "No", romaji: "Iie", meaning: "No" },
  { situation: "Apologizing", romaji: "Gomen nasai", meaning: "Sorry" },
  { situation: "Nice to meet you", romaji: "Yoroshiku onegaishimasu", meaning: "Nice to meet you / please be kind to me" },
  { situation: "Toasting a drink", romaji: "Kanpai!", meaning: "Cheers!" },
  { situation: "Saying you don't understand", romaji: "Wakarimasen", meaning: "I don't understand" },
  { situation: "Saying you don't speak Japanese", romaji: "Nihongo ga wakarimasen", meaning: "I don't speak/understand Japanese" },
  { situation: "Asking for a ticket", romaji: "Chiketto o onegaishimasu", meaning: "A ticket, please" },
  { situation: "Exchanging a drink chip", romaji: "Dorinku hikikae, onegaishimasu", meaning: "Drink exchange, please" },
  { situation: "Asking a price", romaji: "Ikura desu ka?", meaning: "How much is it?" },
  { situation: "Asking for a cheki", romaji: "Cheki onegaishimasu", meaning: "A cheki (photo), please" },
  { situation: "Asking if photos are OK", romaji: "Satsuei, daijoubu desu ka?", meaning: "Is it okay to take photos?" },
  { situation: "Complimenting the band after a set", romaji: "Saikou deshita!", meaning: "That was the best!" },
  { situation: "Asking for the toilet", romaji: "Toire wa doko desu ka?", meaning: "Where is the toilet?" },
  { situation: "Asking where to queue", romaji: "Retsu wa doko desu ka?", meaning: "Where is the line/queue?" },
  { situation: "Checking if English is OK", romaji: "Eigo, daijoubu desu ka?", meaning: "Is English okay?" },
  { situation: "Saying thank you", romaji: "Arigatou gozaimasu", meaning: "Thank you" },
  { situation: "Getting someone's attention", romaji: "Sumimasen", meaning: "Excuse me" },
  { situation: "Asking for the exit", romaji: "Deguchi wa doko desu ka?", meaning: "Where is the exit?" },
  { situation: "Making a general request", romaji: "Onegaishimasu", meaning: "Please" },
];
