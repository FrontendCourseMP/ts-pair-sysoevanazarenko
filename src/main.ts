import { FamilyTree } from './treeService.js';
import { ParentChildPair } from './types.js';

// Пример данных: [Мать, Ребенок]
const data: ParentChildPair[] = [
    ["Анна", "Мария"], ["Анна", "Ольга"], // Сестры
    ["Мария", "Катя"], ["Катя", "Лена"]   // Поколения вниз
];

const tree = new FamilyTree(data);

document.getElementById('checkBtn')?.addEventListener('click', () => {
    const p1 = (document.getElementById('person1') as HTMLInputElement).value;
    const p2 = (document.getElementById('person2') as HTMLInputElement).value;
    const resultElement = document.getElementById('result')!;

    const relation = tree.getRelation(p1, p2);
    resultElement.innerText = `Связь ${p2} по отношению к ${p1}: ${relation}`;
});