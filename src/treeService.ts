import { ParentChildPair, Kinship } from './types.js';

export class FamilyTree {
    private parents = new Map<string, string>(); // ребенок -> мать
    private children = new Map<string, string[]>(); // мать -> [дети]

    constructor(pairs: ParentChildPair[]) {
        pairs.forEach(([parent, child]) => {
            this.parents.set(child, parent);
            if (!this.children.has(parent)) this.children.set(parent, []);
            this.children.get(parent)!.push(child);
        });
    }

    getRelation(first: string, second: string): Kinship {
        if (first === second) return "Нет прямой связи";

        // Проверяем прямых потомков (вниз по дереву)
        if (this.parents.get(second) === first) return "Мать";
        
        const grandma = this.parents.get(this.parents.get(second) || "");
        if (grandma === first) return "Бабушка";

        const greatGrandma = this.parents.get(grandma || "");
        if (greatGrandma === first) return "Прабабушка";

        // Проверяем предков (вверх по дереву)
        if (this.parents.get(first) === second) return "Дочь";
        
        const granddaughter = this.parents.get(this.parents.get(first) || "");
        if (granddaughter === second) return "Внучка";

        const greatGranddaughter = this.parents.get(granddaughter || "");
        if (greatGranddaughter === second) return "Правнучка";

        // Проверяем сестер (общий родитель)
        const firstParent = this.parents.get(first);
        const secondParent = this.parents.get(second);
        if (firstParent && firstParent === secondParent) return "Сестра";

        return "Нет прямой связи";
    }
}