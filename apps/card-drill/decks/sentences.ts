import type { Item } from './index';
import { phrase } from './spanish';

/*
 * One sentence per verb and tense, for the cannon. Each line: time word | what follows the
 * verb | the same in English. The subject changes, so nothing in a sentence may depend on
 * who does it (no "contento", no "su"). Order: present, preterite, imperfect, future.
 */
const TENSES = ['present', 'preterite', 'imperfect', 'future'];

const SENTENCES: Record<string, string> = {
  ser: `
Ahora|parte del equipo|part of the team now
El año pasado|parte del equipo|part of the team last year
Antes|parte del coro|part of the choir
Mañana|parte del jurado|part of the jury tomorrow`,
  tener: `
Hoy|mucho trabajo|a lot of work today
Ayer|un examen|an exam yesterday
Antes|un perro|a dog
Mañana|más tiempo|more time tomorrow`,
  hablar: `
Cada día|con Marta|with Marta every day
Anoche|con el médico|with the doctor last night
Antes|con acento|with an accent
Mañana|con el jefe|with the boss tomorrow`,
  ir: `
Los lunes|al gimnasio|to the gym on Mondays
Ayer|al cine|to the cinema yesterday
Antes|a la playa cada verano|to the beach every summer
Mañana|al mercado|to the market tomorrow`,
  estar: `
Ahora|en casa|at home now
Ayer|en la oficina|at the office yesterday
Antes|en el bar cada noche|at the bar every night
Mañana|en Sevilla|in Seville tomorrow`,
  comer: `
Los domingos|paella|paella on Sundays
Ayer|paella|paella yesterday
Antes|mucha carne|a lot of meat
Mañana|en un restaurante|at a restaurant tomorrow`,
  hacer: `
Cada tarde|los deberes|the homework every afternoon
Ayer|la compra|the shopping yesterday
Antes|mucho deporte|a lot of sport
Mañana|la limpieza|the cleaning tomorrow`,
  vivir: `
Ahora|en el centro|in the centre now
En 2010|en París|in Paris in 2010
Antes|en un pueblo|in a village
Algún día|en la costa|on the coast one day`,
  poder: `
Hoy|salir antes|leave early today
Ayer|abrir la puerta|open the door yesterday
Antes|correr diez kilómetros|run ten kilometres back then
Mañana|descansar|rest tomorrow`,
  querer: `
Ahora|un café|a coffee now
Ayer|salir|to go out yesterday
Antes|vivir en Italia|to live in Italy
Mañana|dormir más|to sleep more tomorrow`,
  decir: `
Cada día|lo mismo|the same thing every day
Ayer|que no|no yesterday
Antes|lo contrario|the opposite
Mañana|algo importante|something important tomorrow`,
  venir: `
Cada viernes|a cenar|for dinner every Friday
Ayer|en tren|by train yesterday
Antes|en coche|by car
Mañana|a la fiesta|to the party tomorrow`,
  ver: `
Desde aquí|el mar|the sea from here
Ayer|una película|a film yesterday
Antes|a Luis cada día|Luis every day
Mañana|a los abuelos|the grandparents tomorrow`,
  dar: `
Hoy|una clase|a class today
Ayer|una sorpresa a Luis|Luis a surprise yesterday
Antes|clases de piano|piano lessons
Mañana|una respuesta|an answer tomorrow`,
  saber: `
En clase|la respuesta|the answer in class
Ayer|la verdad|the truth yesterday
Antes|todas las capitales|all the capitals back then
Mañana|el resultado|the result tomorrow`,
  poner: `
Cada día|sal en la ensalada|salt in the salad every day
Ayer|el coche en el garaje|the car in the garage yesterday
Antes|azúcar en el café|sugar in the coffee
Mañana|flores en la mesa|flowers on the table tomorrow`,
  salir: `
Cada día|a las ocho|at eight every day
Ayer|del trabajo tarde|work late yesterday
Antes|de casa a las seis|home at six
Mañana|muy temprano|very early tomorrow`,
  pensar: `
Ahora|en las vacaciones|about the holidays now
Ayer|en el futuro|about the future yesterday
Antes|en el trabajo todo el día|about work all day
Mañana|en otra solución|of another solution tomorrow`,
  dormir: `
Cada noche|ocho horas|eight hours every night
Anoche|muy mal|very badly last night
Antes|con la luz encendida|with the light on
Mañana|en un hotel|in a hotel tomorrow`,
  pedir: `
Hoy|la cuenta|the bill today
Ayer|un taxi|a taxi yesterday
Antes|pizza los viernes|pizza on Fridays
Mañana|ayuda|help tomorrow`,
};

/** Spanish and English subject per person; where there are several, one is drawn. */
const SUBJECTS: [string, string][][] = [
  [['yo', 'I']],
  [['tú', 'You']],
  [['él', 'He'], ['ella', 'She'], ['Ana', 'Ana']],
  [['nosotros', 'We']],
  [['vosotros', 'You all']],
  [['ellos', 'They'], ['ellas', 'They'], ['mis padres', 'My parents']],
];

export interface Sentence {
  /** Before and after the gap. */
  before: string;
  after: string;
  english: string;
}

export function sentenceFor(item: Item): Sentence {
  const { verb, tense, person } = item.form!;
  const line = SENTENCES[verb].trim().split('\n')[TENSES.indexOf(tense)];
  const [time, rest, english] = line.split('|');
  const choices = SUBJECTS[person];
  const [es, en] = choices[Math.floor(Math.random() * choices.length)];
  return { before: `${time} ${es}`, after: `${rest}.`, english: `${en} ${phrase(verb, tense, person)} ${english}.` };
}
