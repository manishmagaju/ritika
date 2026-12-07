import type { Q } from "@/components/GrammarQuiz";
export const GRAMMAR: Record<string, { title: string; intro: string; questions: Q[] }> = {
  articles: { title: "Articles", intro: "Use a/an for a non-specific singular noun, the for something specific or already mentioned.", questions: [
    { q: "She is ___ honest teacher.", options: ["a", "an", "the"], answer: 1, why: "'Honest' starts with a vowel sound (the h is silent), so we use 'an'." },
    { q: "I saw a film yesterday. ___ film was excellent.", options: ["A", "An", "The"], answer: 2, why: "The film was already mentioned, so it is specific: 'The'." },
    { q: "He plays ___ guitar every evening.", options: ["a", "the", "no article"], answer: 1, why: "We use 'the' with musical instruments: play the guitar." } ] },
  tenses: { title: "Tenses", intro: "Tenses show when an action happens and how it relates to now.", questions: [
    { q: "I ___ here since 2020.", options: ["live", "have lived", "am living"], answer: 1, why: "'Since' with a period up to now takes the present perfect." },
    { q: "When I arrived, they ___ dinner.", options: ["had", "were having", "have"], answer: 1, why: "A longer action in progress in the past uses the past continuous." },
    { q: "Water ___ at 100°C.", options: ["boils", "is boiling", "boiled"], answer: 0, why: "General truths use the simple present." } ] },
  "subject-verb-agreement": { title: "Subject-Verb Agreement", intro: "A verb must agree with its subject in number.", questions: [
    { q: "The list of items ___ on the desk.", options: ["is", "are", "were"], answer: 0, why: "The subject is 'list' (singular), not 'items'." },
    { q: "Neither the teacher nor the students ___ ready.", options: ["is", "are", "was"], answer: 1, why: "With neither/nor, the verb agrees with the nearer subject: 'students'." },
    { q: "Everyone ___ invited.", options: ["are", "were", "is"], answer: 2, why: "'Everyone' is singular." } ] },
  prepositions: { title: "Prepositions", intro: "Prepositions link nouns to other words and often depend on fixed phrases.", questions: [
    { q: "She is good ___ mathematics.", options: ["at", "in", "on"], answer: 0, why: "'Good at' is the standard collocation." },
    { q: "We will meet ___ Monday.", options: ["in", "on", "at"], answer: 1, why: "Use 'on' with days of the week." },
    { q: "He is interested ___ music.", options: ["on", "at", "in"], answer: 2, why: "'Interested in' is the standard collocation." } ] },
};
