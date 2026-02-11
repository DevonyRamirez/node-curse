import { findHeroById } from "./services/hero.service.js";


const hero=findHeroById(5);
console.log(hero?.name ??  'Hero not found');